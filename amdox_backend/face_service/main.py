from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import cv2
import base64
import io
from PIL import Image

app = FastAPI()

MODEL_PATH = "best_model.h5"
model = None
face_cascade = None

class FaceRequest(BaseModel):
    image_b64: str
    user_hash: str

EMOTIONS = ('angry', 'disgust', 'fear', 'happy', 'sad', 'surprise', 'neutral')

@app.on_event("startup")
def load_resources():
    global model, face_cascade
    try:
        model = load_model(MODEL_PATH)
        # Load Haar Cascade
        # We use the one included in cv2
        face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        print("Model and Face Cascade loaded.")
    except Exception as e:
        print(f"Error loading resources: {e}")

@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}

def process_image(img_b64):
    # Decode base64
    try:
        img_data = base64.b64decode(img_b64)
        img = Image.open(io.BytesIO(img_data))
        img = img.convert('RGB')
        img_np = np.array(img)
        return img_np
    except Exception as e:
        raise ValueError(f"Invalid image data: {e}")

@app.post("/predict")
def predict(request: FaceRequest):
    if not model or not face_cascade:
        raise HTTPException(status_code=503, detail="Model not loaded")

    try:
        img_np = process_image(request.image_b64)
        
        # Detect face
        # Haar requires grayscale usually, but the original code used RGB var named gray.
        # We'll use grayscale for detection as per standard OpenCV
        gray = cv2.cvtColor(img_np, cv2.COLOR_RGB2GRAY)
        faces = face_cascade.detectMultiScale(gray, 1.32, 5)

        if len(faces) == 0:
            # If no face detected, maybe resize whole image or return error?
            # We'll return neutral/error to avoid crashing
            return {
                "user_hash": request.user_hash,
                "emotion": "neutral",
                "confidence": 0.0,
                "note": "No face detected"
            }

        # Take the largest face
        # (x, y, w, h)
        faces = sorted(faces, key=lambda f: f[2] * f[3], reverse=True)
        (x, y, w, h) = faces[0]

        # Crop and Process
        # Original code: gray_img (which was RGB) -> crop -> resize 224
        roi_rgb = img_np[y:y+h, x:x+w]
        roi_resized = cv2.resize(roi_rgb, (224, 224))
        
        img_pixels = image.img_to_array(roi_resized)
        img_pixels = np.expand_dims(img_pixels, axis=0)
        img_pixels /= 255.0

        predictions = model.predict(img_pixels)
        max_index = np.argmax(predictions[0])
        predicted_emotion = EMOTIONS[max_index]
        confidence = float(predictions[0][max_index])

        return {
            "user_hash": request.user_hash,
            "emotion": predicted_emotion,
            "confidence": confidence
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
