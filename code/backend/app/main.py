from fastapi import FastAPI
from app.api.routers import auth

app = FastAPI(title="GroupSync API")

app.include_router(auth.router)

@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
