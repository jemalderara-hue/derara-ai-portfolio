
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routes.general import router as general_router
from app.routes.chat import router as chat_router


app = FastAPI(
    title=settings.app_name,
    description="Backend API for Derara's personal AI portfolio and assistant.",
    version=settings.api_version,
)


# Allow local development and deployed React frontend
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://derara-ai-portfolio.vercel.app",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# Register API routes
app.include_router(general_router)
app.include_router(chat_router)
