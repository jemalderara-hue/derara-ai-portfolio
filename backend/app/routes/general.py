from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def home():
    return {
        "message": "Welcome to Derara AI Portfolio API!",
        "status": "running",
    }


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "Derara AI Portfolio API",
    }
