import zipfile
from io import BytesIO
from pathlib import Path

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse, StreamingResponse

from app.core.config import settings
from app.services.audio_processor import get_stem_files

router = APIRouter()


@router.get("/download/{task_id}/{stem}")
async def download_stem(task_id: str, stem: str):
    """
    Download a single stem file.

    Args:
        task_id: The task identifier
        stem: The stem name (vocals, drums, bass, other)
    """
    output_dir = settings.output_dir / task_id
    stem_file = output_dir / f"{stem}.wav"

    if not stem_file.exists():
        raise HTTPException(status_code=404, detail=f"Stem '{stem}' not found")

    return FileResponse(
        path=stem_file,
        filename=f"{stem}.wav",
        media_type="audio/wav",
    )


@router.get("/download/{task_id}/all")
async def download_all_stems(task_id: str):
    """
    Download all stems as a ZIP file.

    Args:
        task_id: The task identifier
    """
    output_dir = settings.output_dir / task_id

    if not output_dir.exists():
        raise HTTPException(status_code=404, detail="Task output not found")

    stems = get_stem_files(task_id)
    if not stems:
        raise HTTPException(status_code=404, detail="No stems available")

    # Create ZIP in memory
    zip_buffer = BytesIO()
    with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zip_file:
        for stem in stems:
            stem_path = output_dir / f"{stem}.wav"
            if stem_path.exists():
                zip_file.write(stem_path, f"{stem}.wav")

    zip_buffer.seek(0)

    return StreamingResponse(
        zip_buffer,
        media_type="application/zip",
        headers={"Content-Disposition": f"attachment; filename=stems_{task_id[:8]}.zip"},
    )
