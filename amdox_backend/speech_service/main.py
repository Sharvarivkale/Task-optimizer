from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
import numpy as np
import pickle
import os
import base64
import tempfile
import soundfile as sf
import librosa
# Import the extract_feature function from the copied utilities.py
# We might need to adjust it if it has dependencies we don't want, but it looks clean.
try:
    from utilities import extract_feature
except ImportError:
    # Fallback if utilities.py has issues
    def extract_feature(file_name, **kwargs):
        with sf.SoundFile(file_name) as sound_file:
            X = sound_file.read(dtype="float32")
            sample_rate = sound_file.samplerate
            mfccs = np.mean(librosa.feature.mfcc(y=X, sr=sample_rate, n_mfcc=40).T, axis=0)
        return mfccs

app = FastAPI()

MODEL_PATH = "speech_model.pkl"
model = None

class AudioRequest(BaseModel):
    audio_b64: str
    user_hash: str

@app.on_event("startup")
def load_resources():
    global model
    try:
        if os.path.exists(MODEL_PATH):
            with open(MODEL_PATH, 'rb') as f:
                model = pickle.load(f)
            print("Speech Model loaded.")
        else:
            print("Speech Model not found. Using dummy fallback.")
    except Exception as e:
        print(f"Error loading speech model: {e}")

@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}

@app.post("/predict")
def predict(request: AudioRequest):
    try:
        # Decode base64
        audio_data = base64.b64decode(request.audio_b64)
        
        # Save to temp file because extract_feature uses soundfile.SoundFile(path)
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
            tmp.write(audio_data)
            tmp_path = tmp.name
        
        try:
            # Extract features (match the params used in training usually)
            # The utilities.py default extract_feature uses kwargs.
            # We'll use mfcc=True, chroma=True, mel=True as seen in the loading_data.py snippet from earlier
            features = extract_feature(tmp_path, mfcc=True, chroma=True, mel=True)
            
            # Reshape for sklearn (1, n_features)
            features = features.reshape(1, -1)

            if model:
                prediction = model.predict(features)
                emotion = prediction[0]
                # Scikit-learn predict doesn't give confidence easily for all models (SVC needs probability=True)
                # We'll try predict_proba if available
                confidence = 0.8 # Default
                if hasattr(model, "predict_proba"):
                    probs = model.predict_proba(features)
                    confidence = float(np.max(probs))
            else:
                # Fallback Logic
                emotion = "neutral"
                confidence = 0.5
                
            return {
                "user_hash": request.user_hash,
                "emotion": emotion,
                "confidence": confidence
            }
        finally:
            if os.path.exists(tmp_path):
                os.remove(tmp_path)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
