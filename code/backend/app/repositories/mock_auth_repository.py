from typing import TypedDict

import bcrypt


class MockUser(TypedDict):
    id: str
    name: str
    email: str
    programme: str
    programme_code: str
    year: int


_DEMO_PASSWORD_HASH = (
    "$2b$12$E/nC0b82KYBQv/ljT1gwE.qTOemI1H2x7.SJK/9p5WQMpgsev0yua"
)

_DEMO_USER: MockUser = {
    "id": "demo-user-001",
    "name": "John Doe",
    "email": "john.doe@mail.dcu.ie",
    "programme": "BSc in Computer Science",
    "programme_code": "COMSCI3",
    "year": 3,
}


def get_user_by_email(email: str) -> MockUser | None:
    if email.casefold() == _DEMO_USER["email"].casefold():
        return _DEMO_USER.copy()
    return None


def get_user_by_id(user_id: str) -> MockUser | None:
    if user_id == _DEMO_USER["id"]:
        return _DEMO_USER.copy()
    return None


def verify_demo_password(password: str) -> bool:
    encoded_password = password.encode("utf-8")
    if len(encoded_password) > 72:
        return False
    return bcrypt.checkpw(encoded_password, _DEMO_PASSWORD_HASH.encode("ascii"))
