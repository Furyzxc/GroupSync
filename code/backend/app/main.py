from fastapi import FastAPI, Request
from fastapi.encoders import jsonable_encoder
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routers import auth
from app.core.config import settings

app = FastAPI(title="GroupSync API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    errors = exc.errors()
    if request.url.path != "/auth/login":
        return JSONResponse(
            status_code=422,
            content={"detail": jsonable_encoder(errors)},
        )

    missing_fields = [error for error in errors if error["type"] == "missing"]

    if missing_fields:
        field_name = str(missing_fields[0]["loc"][-1])
        message = f"{field_name} field is missing."
    else:
        message = "Invalid request fields."

    return JSONResponse(
        status_code=400,
        content={"data": {"message": message}, "resultCode": 2},
    )


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
