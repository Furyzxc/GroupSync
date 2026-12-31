from datetime import datetime, timedelta, timezone
from typing import Any

from jose import JWTError, jwt
from starlette.responses import Response

from app.core.config import settings

ALGORITHM = "HS256"
ACCESS_COOKIE_NAME = "access_token"
REFRESH_COOKIE_NAME = "refresh_token"
ACCESS_TOKEN_SECONDS = settings.access_token_expire_minutes * 60
REFRESH_TOKEN_SECONDS = settings.refresh_token_expire_days * 24 * 60 * 60


def create_access_token(user_id: str, session_id: str) -> str:
    expires_at = datetime.now(timezone.utc) + timedelta(
        seconds=ACCESS_TOKEN_SECONDS
    )
    payload = {
        "sub": user_id,
        "sid": session_id,
        "type": "access",
        "exp": expires_at,
    }
    return jwt.encode(
        payload,
        settings.secret_key.get_secret_value(),
        algorithm=ALGORITHM,
    )


def create_refresh_token(
    user_id: str, session_id: str, token_id: str
) -> str:
    expires_at = datetime.now(timezone.utc) + timedelta(
        seconds=REFRESH_TOKEN_SECONDS
    )
    payload = {
        "sub": user_id,
        "sid": session_id,
        "jti": token_id,
        "type": "refresh",
        "exp": expires_at,
    }
    return jwt.encode(
        payload,
        settings.secret_key.get_secret_value(),
        algorithm=ALGORITHM,
    )


def decode_token(
    token: str, expected_type: str, *, verify_expiration: bool = True
) -> dict[str, Any] | None:
    try:
        payload = jwt.decode(
            token,
            settings.secret_key.get_secret_value(),
            algorithms=[ALGORITHM],
            options={"verify_exp": verify_expiration},
        )
    except JWTError:
        return None

    if payload.get("type") != expected_type:
        return None
    return payload


def set_auth_cookies(
    response: Response, access_token: str, refresh_token: str
) -> None:
    cookie_options = {
        "httponly": True,
        "secure": settings.cookie_secure,
        "samesite": settings.cookie_samesite,
        "path": "/",
    }
    response.set_cookie(
        key=ACCESS_COOKIE_NAME,
        value=access_token,
        max_age=ACCESS_TOKEN_SECONDS,
        **cookie_options,
    )
    response.set_cookie(
        key=REFRESH_COOKIE_NAME,
        value=refresh_token,
        max_age=REFRESH_TOKEN_SECONDS,
        **cookie_options,
    )


def clear_auth_cookies(response: Response) -> None:
    cookie_options = {
        "httponly": True,
        "secure": settings.cookie_secure,
        "samesite": settings.cookie_samesite,
        "path": "/",
    }
    response.delete_cookie(key=ACCESS_COOKIE_NAME, **cookie_options)
    response.delete_cookie(key=REFRESH_COOKIE_NAME, **cookie_options)