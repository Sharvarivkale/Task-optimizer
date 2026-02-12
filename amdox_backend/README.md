# Amdox AI-Powered Task Optimizer Backend

This is the unified backend system for Amdox.

## Architecture
- **Microservices**:
  - `face_service`: Facial Emotion Detection (TensorFlow/Keras)
  - `text_service`: Text Emotion Detection (LSTM/TensorFlow)
  - `speech_service`: Speech Emotion Detection (Librosa/Sklearn)
  - `stress_service`: Logic-based stress computation from history
  - `task_service`: Rule-based task recommendation
- **API Gateway**: FastAPI orchestrator (`/observe`)
- **Database**: MySQL 8.0
- **Queue**: Redis + Celery (Background HR Alerts)

## Prerequisites
- Docker & Docker Compose

## Running the System
1. **Start all services**:
   ```bash
   cd amdox_backend
   docker-compose up --build
   ```
   *Note: First run might take time to build images and download MySQL/TF dependencies.*

2. **Access API**:
   - Gateway: `http://localhost:8000/docs`
   - Face Service: `http://localhost:8001/docs`
   - Text Service: `http://localhost:8002/docs`
   - Speech Service: `http://localhost:8003/docs`

## API Usage
**POST /observe**
```json
{
  "user_id": "john_doe",
  "text_content": "I am feeling a bit stressed about the deadline.",
  "image_b64": "<base64_string>",
  "audio_b64": "<base64_string>"
}
```

## Data Privacy
- User IDs are hashed (SHA-256) immediately.
- Raw audio/images are processed in memory and NOT stored.
- Only metadata (emotion label, confidence, timestamp) is persisted.

## Troubleshooting
- If `speech_service` warns about missing model, it uses a fallback. To fix, place `speech_model.pkl` in `speech_service/`.
- If MySQL connection fails initially, wait a few seconds for the container to initialize.
