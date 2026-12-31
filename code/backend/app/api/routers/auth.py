from fastapi import APIRouter, Depends, Request, Response
from fastapi.responses import JSONResponse

from app.api.dependencies import get_authenticated_user
from app.core.security import (
    ACCESS_COOKIE_NAME,
    REFRESH_COOKIE_NAME,
    clear_auth_cookies,
    set_auth_cookies,
)
from app.repositories.mock_auth_repository import MockUser
from app.schemas.auth import (
    AuthMessageResponse,
    AuthSuccessResponse,
    LoginRequest,
)
from app.services.auth_service import (
    authenticate,
    create_session,
    revoke_session,
    rotate_refresh_token,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


def unauthorized_response() -> JSONResponse:
    return JSONResponse(
        status_code=401,
        content={
            "data": {"message": "You are not authorised"},
            "resultCode": 1,
        },
    )


@router.post("/login", response_model=AuthSuccessResponse)
def login(
    credentials: LoginRequest, response: Response
) -> dict | JSONResponse:
    user = authenticate(credentials.email, credentials.password)
    if user is None:
        return JSONResponse(
            status_code=400,
            content={
                "data": {"message": "Invalid credentials."},
                "resultCode": 1,
            },
        )

    access_token, refresh_token = create_session(user["id"])
    set_auth_cookies(response, access_token, refresh_token)
    return {"data": user, "resultCode": 0}


@router.get("/me", response_model=AuthSuccessResponse)
def get_current_user(
    user: MockUser | None = Depends(get_authenticated_user),
) -> dict | JSONResponse:
    if user is None:
        return unauthorized_response()
    return {"data": user, "resultCode": 0}


@router.post("/refresh", response_model=AuthMessageResponse)
def refresh(request: Request, response: Response) -> dict | JSONResponse:
    tokens = rotate_refresh_token(request.cookies.get(REFRESH_COOKIE_NAME))
    if tokens is None:
        return unauthorized_response()

    access_token, refresh_token = tokens
    set_auth_cookies(response, access_token, refresh_token)
    return {
        "data": {"message": "Session refreshed."},
        "resultCode": 0,
    }


@router.post("/logout", response_model=AuthMessageResponse)
def logout(request: Request, response: Response) -> dict:
    revoke_session(
        request.cookies.get(ACCESS_COOKIE_NAME),
        request.cookies.get(REFRESH_COOKIE_NAME),
    )
    clear_auth_cookies(response)
    return {
        "data": {"message": "You are logged out."},
        "resultCode": 0,
    }