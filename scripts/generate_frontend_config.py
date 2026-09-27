#!/usr/bin/env python3
"""Write the public API origin into the static frontend during deployment."""

import os
from pathlib import Path


api_url = os.environ.get("DHARTI_API_URL", "").rstrip("/")
config_path = Path(__file__).resolve().parent.parent / "web" / "js" / "api_config.js"
config_path.write_text(
    "// Generated during the frontend deployment. Do not put secrets here.\n"
    f"window.DHARTI_API_URL = {api_url!r};\n",
    encoding="utf-8",
)