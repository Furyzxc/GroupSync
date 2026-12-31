import secrets
from dataclasses import dataclass
from threading import RLock
from typing import Any

from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.repositories.mock_auth_repository import (
    MockUser,
    get_user_by_email,
    get_user_by_id,
    verify_demo_password,
)


@dataclass
class AuthSession:
    user_id: str
    refresh_token_id: str


_sessions: dict[str, AuthSession] = {}
_sessions_lock = RLock()


def authenticate(email: str, password: str) -> MockUser | None:
    user = get_user_by_email(email)
    if user is None or not verify_demo_password(password):
        return None
    return user


def create_session(user_id: str) -> tuple[str, str]:
    session_id = secrets.token_urlsafe(24)
    refresh_token_id = secrets.token_urlsafe(24)
    with _sessions_lock:
        _sessions[session_id] = AuthSession(user_id, refresh_token_id)

    access_token = create_access_token(user_id, session_id)
    refresh_token = create_refresh_token(
        user_id, session_id, refresh_token_id
    )
    return access_token, refresh_token


def get_user_from_access_token(token: str | None) -> MockUser | None:
    if not token:
        return None
    payload = decode_token(token, "access")
    if payload is None:
        return None

    user_id = payload.get("sub")
    session_id = payload.get("sid")
    if not isinstance(user_id, str) or not isinstance(session_id, str):
        return None

    with _sessions_lock:
        session = _sessions.get(session_id)
        if session is None or session.user_id != user_id:
            return None
    return get_user_by_id(user_id)


def rotate_refresh_token(token: str | None) -> tuple[str, str] | None:
    if not token:
        return None
    payload = decode_token(token, "refresh")
    if payload is None:
        return None

    user_id = payload.get("sub")
    session_id = payload.get("sid")
    token_id = payload.get("jti")
    if not all(
        isinstance(value, str) for value in (user_id, session_id, token_id)
    ):
        return None

    with _sessions_lock:
        session = _sessions.get(session_id)
        if (
            session is None
            or session.user_id != user_id
            or session.refresh_token_id != token_id
        ):
            return None

        new_token_id = secrets.token_urlsafe(24)
        session.refresh_token_id = new_token_id
        access_token = create_access_token(user_id, session_id)
        refresh_token = create_refresh_token(
            user_id, session_id, new_token_id
        )
    return access_token, refresh_token


def revoke_session(
    access_token: str | None, refresh_token: str | None
) -> None:
    token_payloads: list[dict[str, Any]] = []
    if access_token:
        payload = decode_token(
            access_token, "access", verify_expiration=False
        )
        if payload is not None:
            token_payloads.append(payload)
    if refresh_token:
        payload = decode_token(
            refresh_token, "refresh", verify_expiration=False
        )
        if payload is not None:
            token_payloads.append(payload)

    with _sessions_lock:
        for payload in token_payloads:
            session_id = payload.get("sid")
            user_id = payload.get("sub")
            session = (
                _sessions.get(session_id)
                if isinstance(session_id, str)
                else None
            )
            if session is None or session.user_id != user_id:
                continue
            if payload.get("type") == "access":
                _sessions.pop(session_id, None)
            elif session.refresh_token_id == payload.get("jti"):
                _sessions.pop(session_id, None)


def clear_sessions() -> None:
    with _sessions_lock:
        _sessions.clear()
