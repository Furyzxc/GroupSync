from fastapi import APIRouter 

# api router creates collection of routes for authentication endpoints
router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.get("/me")
def get_current_user():
    """
    Get the current authenticated user.
    """
    return {"message": "Authentication router is working"}