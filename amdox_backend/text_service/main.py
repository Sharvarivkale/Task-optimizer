from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
import pickle
import numpy as np
import os

app = FastAPI()

MODEL_PATH = "sentiment_lstm_model.h5"
TOKENIZER_PATH = "tokenizer.pkl"

model = None
tokenizer = None

class TextRequest(BaseModel):
    text: str
    user_hash: str

@app.on_event("startup")
def load_resources():
    global model, tokenizer
    try:
        model = load_model(MODEL_PATH)
        with open(TOKENIZER_PATH, 'rb') as f:
            tokenizer = pickle.load(f)
        print("Model and Tokenizer loaded successfully.")
    except Exception as e:
        print(f"Error loading resources: {e}")
        # We don't raise here to allow health check to pass, but predict will fail
        
@app.get("/health")
def health():
    return {"status": "ok", "model_loaded": model is not None}

@app.post("/predict")
def predict(request: TextRequest):
    if not model or not tokenizer:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        sequence = tokenizer.texts_to_sequences([request.text])
        padded_sequence = pad_sequences(sequence, maxlen=200)
        prediction = model.predict(padded_sequence)
        score = float(prediction[0][0])
        
        # Map binary sentiment to emotion
        emotion = "Positive" if score > 0.5 else "Negative"
        confidence = score if score > 0.5 else 1 - score
        
        return {
            "user_hash": request.user_hash,
            "emotion": emotion,
            "confidence": confidence
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
