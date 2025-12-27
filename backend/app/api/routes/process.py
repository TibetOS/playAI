from celery.result import AsyncResult
from fastapi import APIRouter, HTTPException

from app.core.celery_app import celery_app
from app.models.schemas import TaskStatus, TaskStatusResponse
from app.services.audio_processor import get_stem_files

router = APIRouter()


@router.get("/status/{task_id}", response_model=TaskStatusResponse)
async def get_task_status(task_id: str) -> TaskStatusResponse:
    """
    Get the status of a processing task.

    Returns the current status, progress percentage, and available stems when complete.
    """
    result = AsyncResult(task_id, app=celery_app)

    if result.state == "PENDING":
        return TaskStatusResponse(
            task_id=task_id,
            status=TaskStatus.PENDING,
            progress=0,
            message="Task is queued and waiting to be processed",
        )

    elif result.state == "PROCESSING":
        info = result.info or {}
        return TaskStatusResponse(
            task_id=task_id,
            status=TaskStatus.PROCESSING,
            progress=info.get("progress", 0),
            message=info.get("message", "Processing..."),
        )

    elif result.state == "SUCCESS":
        info = result.result or {}
        stems = get_stem_files(task_id)
        return TaskStatusResponse(
            task_id=task_id,
            status=TaskStatus.COMPLETED,
            progress=100,
            message=info.get("message", "Processing complete"),
            stems=stems,
        )

    elif result.state == "FAILURE":
        info = result.info or {}
        error_msg = str(result.result) if result.result else "Unknown error"
        return TaskStatusResponse(
            task_id=task_id,
            status=TaskStatus.FAILED,
            progress=0,
            message="Processing failed",
            error=error_msg,
        )

    else:
        return TaskStatusResponse(
            task_id=task_id,
            status=TaskStatus.PENDING,
            progress=0,
            message=f"Unknown state: {result.state}",
        )
