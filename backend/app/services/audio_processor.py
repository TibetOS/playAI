import os
import shutil
from pathlib import Path
from uuid import uuid4

from app.core.config import settings

ALLOWED_EXTENSIONS = {".mp3", ".wav", ".flac", ".m4a", ".ogg", ".aac"}


def validate_audio_file(filename: str) -> bool:
    """Check if the file has a valid audio extension."""
    ext = Path(filename).suffix.lower()
    return ext in ALLOWED_EXTENSIONS


def generate_task_id() -> str:
    """Generate a unique task ID."""
    return str(uuid4())


def get_upload_path(task_id: str, filename: str) -> Path:
    """Get the path where the uploaded file should be stored."""
    task_dir = settings.upload_dir / task_id
    task_dir.mkdir(parents=True, exist_ok=True)
    return task_dir / filename


def get_output_path(task_id: str) -> Path:
    """Get the output directory for processed stems."""
    output_dir = settings.output_dir / task_id
    output_dir.mkdir(parents=True, exist_ok=True)
    return output_dir


def cleanup_task_files(task_id: str) -> None:
    """Remove all files associated with a task."""
    upload_dir = settings.upload_dir / task_id
    output_dir = settings.output_dir / task_id

    if upload_dir.exists():
        shutil.rmtree(upload_dir)
    if output_dir.exists():
        shutil.rmtree(output_dir)


def get_stem_files(task_id: str) -> list[str]:
    """Get list of available stem files for a task."""
    output_dir = settings.output_dir / task_id
    if not output_dir.exists():
        return []

    stems = []
    for stem_file in output_dir.glob("*.wav"):
        stems.append(stem_file.stem)
    return stems
