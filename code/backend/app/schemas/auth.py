from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class UserData(BaseModel):
    id: str
    name: str
    email: str
    programme: str
    programme_code: str
    year: int


class AuthSuccessResponse(BaseModel):
    data: UserData
    resultCode: int


class AuthMessageResponse(BaseModel):
    data: dict[str, str]
    resultCode: int


