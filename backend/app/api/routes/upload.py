import aiofiles
from fastapi import APIRouter, HTTPException, UploadFile

from app.core.config import settings
from app.models.schemas import UploadResponse
from app.services.audio_processor import (
    generate_task_id,
    get_upload_path,
    validate_audio_file,
)
from app.tasks.separation import separate_audio_task

router = APIRouter()


@router.post("/upload", response_model=UploadResponse)
async def upload_audio(file: UploadFile) -> UploadResponse:
    """
    Upload an audio file for stem separation.

    Accepts: MP3, WAV, FLAC, M4A, OGG, AAC
    Max file size: configured in settings (default 50MB)
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided")

    if not validate_audio_file(file.filename):
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Supported formats: MP3, WAV, FLAC, M4A, OGG, AAC",
        )

    # Check file size
    content = await file.read()
    if len(content) > settings.max_file_size_bytes:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Maximum size: {settings.max_file_size_mb}MB",
        )

    # Generate task ID and save file
    task_id = generate_task_id()
    file_path = get_upload_path(task_id, file.filename)

    async with aiofiles.open(file_path, "wb") as f:
        await f.write(content)

    # Queue the separation task
    separate_audio_task.delay(task_id, file.filename)

    return UploadResponse(
        task_id=task_id,
        filename=file.filename,
        message="File uploaded successfully. Processing started.",
    )
