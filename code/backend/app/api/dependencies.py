from fastapi import Request

from app.core.security import ACCESS_COOKIE_NAME
from app.repositories.mock_auth_repository import MockUser
from app.services.auth_service import get_user_from_access_token


def get_authenticated_user(request: Request) -> MockUser | None:
    return get_user_from_access_token(request.cookies.get(ACCESS_COOKIE_NAME))