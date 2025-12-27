from pathlib import Path

from celery import current_task

from app.core.celery_app import celery_app
from app.core.config import settings
from app.services.demucs_service import separate_stems


@celery_app.task(bind=True, name="separate_audio")
def separate_audio_task(self, task_id: str, filename: str) -> dict:
    """
    Celery task to separate audio into stems using Demucs.

    Args:
        task_id: Unique task identifier
        filename: Name of the uploaded file

    Returns:
        Dictionary with status and stem information
    """
    try:
        # Update progress
        self.update_state(state="PROCESSING", meta={"progress": 10, "message": "Loading audio..."})

        input_file = settings.upload_dir / task_id / filename
        output_dir = settings.output_dir / task_id

        if not input_file.exists():
            raise FileNotFoundError(f"Input file not found: {input_file}")

        # Create output directory
        output_dir.mkdir(parents=True, exist_ok=True)

        # Update progress
        self.update_state(
            state="PROCESSING", meta={"progress": 20, "message": "Separating stems..."}
        )

        # Run Demucs separation
        stems = separate_stems(input_file, output_dir)

        # Update progress
        self.update_state(state="PROCESSING", meta={"progress": 90, "message": "Finalizing..."})

        return {
            "status": "completed",
            "stems": stems,
            "message": f"Successfully separated into {len(stems)} stems",
        }

    except Exception as e:
        self.update_state(state="FAILED", meta={"error": str(e), "message": "Processing failed"})
        raise
