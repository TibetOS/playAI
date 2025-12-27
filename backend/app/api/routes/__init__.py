from fastapi import APIRouter

from app.api.routes import download, process, upload

api_router = APIRouter()

api_router.include_router(upload.router, tags=["upload"])
api_router.include_router(process.router, tags=["process"])
api_router.include_router(download.router, tags=["download"])
