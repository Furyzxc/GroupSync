import pytest
from fastapi.testclient import TestClient

from app.core.config import settings
from app.main import app
from app.services.auth_service import clear_sessions

DEMO_CREDENTIALS = {
    "email": "john.doe@mail.dcu.ie",
    "password": "password1",
}


@pytest.fixture(autouse=True)
def reset_auth_sessions():
    clear_sessions()
    yield
    clear_sessions()


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_login_sets_http_only_access_and_refresh_cookies(client: TestClient):
    response = client.post(
        "/auth/login",
        json=DEMO_CREDENTIALS,
        headers={"Origin": settings.frontend_origin},
    )

    assert response.status_code == 200
    assert response.json()["resultCode"] == 0
    assert response.json()["data"]["email"] == DEMO_CREDENTIALS["email"]
    assert response.headers["access-control-allow-origin"] == settings.frontend_origin
    assert response.headers["access-control-allow-credentials"] == "true"
    assert response.cookies.get("access_token")
    assert response.cookies.get("refresh_token")
    set_cookie_headers = response.headers.get_list("set-cookie")
    assert any(
        "access_token=" in value and "HttpOnly" in value
        for value in set_cookie_headers
    )
    assert any(
        "refresh_token=" in value and "HttpOnly" in value
        for value in set_cookie_headers
    )
    assert any("Max-Age=900" in value for value in set_cookie_headers)
    assert any("Max-Age=259200" in value for value in set_cookie_headers)


def test_invalid_credentials_return_contract_error(client: TestClient):
    response = client.post(
        "/auth/login",
        json={"email": DEMO_CREDENTIALS["email"], "password": "wrong"},
    )

    assert response.status_code == 400
    assert response.json() == {
        "data": {"message": "Invalid credentials."},
        "resultCode": 1,
    }


def test_missing_login_field_returns_contract_error(client: TestClient):
    response = client.post(
        "/auth/login",
        json={"email": DEMO_CREDENTIALS["email"]},
    )

    assert response.status_code == 400
    assert response.json() == {
        "data": {"message": "password field is missing."},
        "resultCode": 2,
    }


def test_me_requires_login(client: TestClient):
    response = client.get("/auth/me")

    assert response.status_code == 401
    assert response.json() == {
        "data": {"message": "You are not authorised"},
        "resultCode": 1,
    }


def test_login_then_me_returns_demo_user(client: TestClient):
    login_response = client.post("/auth/login", json=DEMO_CREDENTIALS)
    assert login_response.status_code == 200

    response = client.get("/auth/me")

    assert response.status_code == 200
    assert response.json()["data"]["email"] == DEMO_CREDENTIALS["email"]


def test_refresh_rotates_tokens_and_rejects_reuse(client: TestClient):
    login_response = client.post("/auth/login", json=DEMO_CREDENTIALS)
    old_refresh_token = login_response.cookies["refresh_token"]

    refresh_response = client.post("/auth/refresh")

    assert refresh_response.status_code == 200
    new_refresh_token = refresh_response.cookies["refresh_token"]
    assert new_refresh_token != old_refresh_token
    assert client.get("/auth/me").status_code == 200

    with TestClient(app) as replay_client:
        replay_client.cookies.set("refresh_token", old_refresh_token)
        replay_response = replay_client.post("/auth/refresh")
        assert replay_response.status_code == 401


def test_logout_clears_cookies_and_revokes_session(client: TestClient):
    client.post("/auth/login", json=DEMO_CREDENTIALS)

    response = client.post("/auth/logout")

    assert response.status_code == 200
    assert response.json() == {
        "data": {"message": "You are logged out."},
        "resultCode": 0,
    }
    assert client.get("/auth/me").status_code == 401