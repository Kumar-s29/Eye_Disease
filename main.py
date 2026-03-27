from pathlib import Path
from typing import Literal
from io import BytesIO
import base64
import tempfile

import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageDraw
from ultralytics import YOLO


def load_model_compat(model_path: Path):
    try:
        return tf.keras.models.load_model(model_path, compile=False)
    except Exception as err:
        if "quantization_config" not in str(err):
            raise

        original_dense = tf.keras.layers.Dense.from_config

        @classmethod
        def fixed_dense_from_config(cls, config):
            config = dict(config)
            config.pop("quantization_config", None)
            return original_dense(config)

        tf.keras.layers.Dense.from_config = fixed_dense_from_config

        try:
            model = tf.keras.models.load_model(model_path, compile=False)
        finally:
            tf.keras.layers.Dense.from_config = original_dense

        return model


def preprocess_image(pil_image: Image.Image, target_size: tuple[int, int]) -> np.ndarray:
    resized = pil_image.resize(target_size)
    arr = np.array(resized, dtype=np.float32) / 255.0
    return np.expand_dims(arr, axis=0)


def model_target_size(model) -> tuple[int, int]:
    _, height, width, _ = model.input_shape
    return int(width), int(height)


def severity_from_confidence(confidence: float) -> Literal["Low", "Moderate", "High"]:
    if confidence >= 85:
        return "High"
    if confidence >= 65:
        return "Moderate"
    return "Low"


def encode_result_image(image_array: np.ndarray, *, is_bgr: bool = False) -> str | None:
    if image_array is None:
        return None

    try:
        if is_bgr and image_array.ndim == 3 and image_array.shape[2] == 3:
            # YOLO plot output is OpenCV-style BGR; convert to RGB for browser display.
            image_array = image_array[:, :, ::-1]
        image = Image.fromarray(image_array.astype(np.uint8))
        buffer = BytesIO()
        image.save(buffer, format="PNG")
        encoded = base64.b64encode(buffer.getvalue()).decode("ascii")
        return f"data:image/png;base64,{encoded}"
    except Exception:
        return None


def build_anemia_explainability_image(
    image: Image.Image, confidence: float, is_positive: bool
) -> str | None:
    canvas = image.copy().convert("RGB")
    draw = ImageDraw.Draw(canvas)

    width, height = canvas.size
    border_width = max(3, min(width, height) // 120)
    border_color = (220, 38, 38) if is_positive else (22, 163, 74)
    draw.rectangle(
        [
            border_width // 2,
            border_width // 2,
            width - (border_width // 2) - 1,
            height - (border_width // 2) - 1,
        ],
        outline=border_color,
        width=border_width,
    )

    label = "Anemia" if is_positive else "Normal"
    text = f"{label} {confidence:.2f}%"
    pad_x = max(8, width // 80)
    pad_y = max(6, height // 120)
    text_bbox = draw.textbbox((0, 0), text)
    text_w = text_bbox[2] - text_bbox[0]
    text_h = text_bbox[3] - text_bbox[1]

    box_coords = [
        pad_x,
        pad_y,
        pad_x + text_w + (pad_x * 2),
        pad_y + text_h + (pad_y * 2),
    ]
    draw.rectangle(box_coords, fill=(255, 255, 255))
    draw.text(
        (pad_x * 2, pad_y * 2),
        text,
        fill=border_color,
    )

    return encode_result_image(np.array(canvas), is_bgr=False)


app = FastAPI(title="Eye Disease API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

base_dir = Path(__file__).parent

try:
    anemia_model = load_model_compat(base_dir / "best_anemia_model.h5")
    jaundice_model = YOLO(str(base_dir / "Jaundice" / "best.pt"))
except Exception as err:
    raise RuntimeError(f"Model loading failed: {err}") from err


@app.get("/health")
def health_check():
    return {"status": "ok"}


async def read_uploaded_image(file: UploadFile) -> Image.Image:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image uploads are supported")

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty")

    try:
        image = Image.open(BytesIO(raw_bytes)).convert("RGB")
        return image
    except Exception as err:
        raise HTTPException(status_code=400, detail=f"Invalid image file: {err}") from err


@app.post("/predict/anemia")
async def predict_anemia(file: UploadFile = File(...)):
    image = await read_uploaded_image(file)
    image_array = preprocess_image(image, model_target_size(anemia_model))

    raw_score = float(anemia_model.predict(image_array, verbose=0)[0][0])
    is_positive = raw_score <= 0.5
    confidence = max(raw_score, 1 - raw_score) * 100
    explainability_image = build_anemia_explainability_image(
        image=image,
        confidence=confidence,
        is_positive=is_positive,
    )

    prediction = "Anemia Detected" if is_positive else "No Anemia Detected"
    severity = severity_from_confidence(confidence) if is_positive else "Low"

    return {
        "prediction": prediction,
        "confidence": round(confidence, 2),
        "severity": severity,
        "gradcam": explainability_image,
    }


@app.post("/predict/jaundice")
async def predict_jaundice(file: UploadFile = File(...)):
    image = await read_uploaded_image(file)
    # Match Streamlit behavior: run YOLO on an image file path with the same threshold.
    with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as tmp:
        tmp_path = Path(tmp.name)

    try:
        image.save(tmp_path)
        results = jaundice_model.predict(source=str(tmp_path), conf=0.3, verbose=False)
    finally:
        tmp_path.unlink(missing_ok=True)

    names = results[0].names if results else {}
    boxes = results[0].boxes if results else None
    detection_image = (
        encode_result_image(results[0].plot(), is_bgr=True) if results else None
    )

    top_label = ""
    top_confidence = 0.0

    if boxes is not None and len(boxes) > 0:
        best_box = max(boxes, key=lambda box: float(box.conf[0].item()))
        class_idx = int(best_box.cls[0].item())
        top_label = str(names.get(class_idx, class_idx)).strip().lower()
        top_confidence = float(best_box.conf[0].item())

    is_positive = top_label == "jaundice"
    confidence = (top_confidence * 100) if top_confidence > 0 else 55.0

    prediction = "Jaundice Detected" if is_positive else "No Jaundice Detected"
    severity = severity_from_confidence(confidence) if is_positive else "Low"

    return {
        "prediction": prediction,
        "confidence": round(confidence, 2),
        "severity": severity,
        "gradcam": detection_image,
    }
