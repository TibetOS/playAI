import subprocess
from pathlib import Path

from app.core.config import settings


def separate_stems(input_file: Path, output_dir: Path) -> list[str]:
    """
    Run Demucs to separate audio into stems.

    Args:
        input_file: Path to the input audio file
        output_dir: Directory to save the output stems

    Returns:
        List of stem names that were created
    """
    model = settings.demucs_model
    device = settings.demucs_device

    # Run demucs command
    cmd = [
        "python",
        "-m",
        "demucs",
        "--two-stems=vocals" if model == "htdemucs" else "",
        "-n",
        model,
        "-d",
        device,
        "-o",
        str(output_dir),
        str(input_file),
    ]

    # Remove empty strings from command
    cmd = [c for c in cmd if c]

    subprocess.run(cmd, check=True, capture_output=True, text=True)

    # Demucs outputs to: output_dir/model_name/track_name/
    # We need to move files to output_dir directly
    track_name = input_file.stem
    demucs_output = output_dir / model / track_name

    stems = []
    if demucs_output.exists():
        for stem_file in demucs_output.glob("*.wav"):
            # Move to output_dir with simple naming
            dest = output_dir / f"{stem_file.stem}.wav"
            stem_file.rename(dest)
            stems.append(stem_file.stem)

        # Clean up demucs folder structure
        import shutil

        shutil.rmtree(output_dir / model)

    return stems
