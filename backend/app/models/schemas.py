from enum import Enum
from pydantic import BaseModel


class TaskStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class StemType(str, Enum):
    VOCALS = "vocals"
    DRUMS = "drums"
    BASS = "bass"
    OTHER = "other"


class UploadResponse(BaseModel):
    task_id: str
    filename: str
    message: str


class TaskStatusResponse(BaseModel):
    task_id: str
    status: TaskStatus
    progress: int = 0
    message: str = ""
    stems: list[str] | None = None
    error: str | None = None


class HealthResponse(BaseModel):
    status: str
    version: str = "0.1.0"
