from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import httpx
import hashlib
import asyncio
import os
from sqlalchemy import create_engine, text
from celery_app import celery_app

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Service URLs
FACE_URL = os.getenv("FACE_SERVICE_URL", "http://face_service:8000")
TEXT_URL = os.getenv("TEXT_SERVICE_URL", "http://text_service:8000")
SPEECH_URL = os.getenv("SPEECH_SERVICE_URL", "http://speech_service:8000")
STRESS_URL = os.getenv("STRESS_SERVICE_URL", "http://stress_service:8000")
TASK_URL = os.getenv("TASK_SERVICE_URL", "http://task_service:8000")

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://user:password@mysql/amdox_db")
engine = create_engine(DATABASE_URL)

class ObservationRequest(BaseModel):
    user_id: str
    text_content: Optional[str] = None
    image_b64: Optional[str] = None
    audio_b64: Optional[str] = None
    timestamp: Optional[str] = None

def hash_user(user_id: str) -> str:
    return hashlib.sha256(user_id.encode()).hexdigest()

@app.post("/observe")
async def observe(request: ObservationRequest):
    user_hash = hash_user(request.user_id)
    
    results = {}
    
    async with httpx.AsyncClient() as client:
        tasks = []
        
        # 1. Calls to Sensing Services
        if request.text_content:
            tasks.append(client.post(f"{TEXT_URL}/predict", json={"text": request.text_content, "user_hash": user_hash}))
        
        if request.image_b64:
            tasks.append(client.post(f"{FACE_URL}/predict", json={"image_b64": request.image_b64, "user_hash": user_hash}))
            
        if request.audio_b64:
            tasks.append(client.post(f"{SPEECH_URL}/predict", json={"audio_b64": request.audio_b64, "user_hash": user_hash}))
            
        responses = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Process Sensing Results
        idx = 0
        detected_emotion = "neutral"
        max_conf = 0.0
        
        if request.text_content:
            res = responses[idx]
            idx += 1
            if not isinstance(res, Exception) and res.status_code == 200:
                data = res.json()
                results['text'] = data
                save_mood_event(user_hash, 'text', data['emotion'], data['confidence'])
                if data['confidence'] > max_conf:
                    max_conf = data['confidence']
                    detected_emotion = data['emotion']

        if request.image_b64:
            res = responses[idx]
            idx += 1
            if not isinstance(res, Exception) and res.status_code == 200:
                data = res.json()
                results['face'] = data
                save_mood_event(user_hash, 'face', data['emotion'], data['confidence'])
                if data['confidence'] > max_conf:
                    max_conf = data['confidence']
                    detected_emotion = data['emotion']

        if request.audio_b64:
            res = responses[idx]
            idx += 1
            if not isinstance(res, Exception) and res.status_code == 200:
                data = res.json()
                results['speech'] = data
                save_mood_event(user_hash, 'speech', data['emotion'], data['confidence'])
                if data['confidence'] > max_conf:
                    max_conf = data['confidence']
                    detected_emotion = data['emotion']

        # 2. Call Stress Service
        stress_res = await client.post(f"{STRESS_URL}/compute_stress", json={"user_hash": user_hash})
        stress_data = {"stress_score": 0}
        if stress_res.status_code == 200:
            stress_data = stress_res.json()
        
        # 3. Call Task Recommendation
        task_res = await client.post(f"{TASK_URL}/recommend", json={
            "user_hash": user_hash, 
            "emotion": detected_emotion, 
            "stress_score": stress_data.get("stress_score", 0)
        })
        task_data = {}
        if task_res.status_code == 200:
            task_data = task_res.json()
            
        # Store recommendation in DB
        if 'recommendations' in task_data:
            save_recommendations(user_hash, task_data['recommendations'])
            
        # Trigger Background Check for HR Alert
        celery_app.send_task("worker.check_hr_alerts", args=[user_hash])

        return {
            "user_hash": user_hash,
            "sensing_results": results,
            "stress_analysis": stress_data,
            "recommendations": task_data.get("recommendations", [])
        }

@app.get("/stress/{user_id}")
async def get_stress_history(user_id: str):
    user_hash = hash_user(user_id)
    try:
        with engine.connect() as conn:
            # Get last 50 entries
            result = conn.execute(text("""
                SELECT timestamp, score FROM stress_scores 
                WHERE user_hash = :u 
                ORDER BY timestamp ASC LIMIT 50
            """), {"u": user_hash}).fetchall()
            
            history = [{"timestamp": r[0].isoformat(), "score": r[1]} for r in result]
            return {"user_hash": user_hash, "history": history}
    except Exception as e:
        print(e)
        return {"history": []}

@app.get("/alerts")
async def get_alerts():
    try:
        with engine.connect() as conn:
            result = conn.execute(text("""
                SELECT id, user_hash, timestamp, alert_reason, is_resolved 
                FROM hr_alerts 
                ORDER BY timestamp DESC LIMIT 20
            """)).fetchall()
            
            alerts = []
            for r in result:
                alerts.append({
                    "id": r[0],
                    "user_hash": r[1],
                    "timestamp": r[2].isoformat(),
                    "alert_reason": r[3],
                    "is_resolved": r[4]
                })
            return {"alerts": alerts}
    except Exception as e:
        print(e)
        return {"alerts": []}

@app.get("/analytics/team")
async def get_team_analytics():
    try:
        with engine.connect() as conn:
            # Avg stress
            avg_stress = conn.execute(text("SELECT AVG(score) FROM stress_scores")).scalar() or 0
            
            # Count reports
            total = conn.execute(text("SELECT COUNT(*) FROM mood_events")).scalar() or 0
            
            # Mood distribution
            moods = conn.execute(text("""
                SELECT emotion, COUNT(*) FROM mood_events 
                GROUP BY emotion
            """)).fetchall()
            
            mood_dist = {m[0]: m[1] for m in moods}
            
            return {
                "avg_stress": float(avg_stress),
                "total_reports": total,
                "mood_distribution": mood_dist
            }
    except Exception as e:
        print(e)
        return {"error": str(e)}

def save_mood_event(user_hash, source, emotion, confidence):
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO mood_events (user_hash, timestamp, source, emotion, confidence)
                VALUES (:u, NOW(), :s, :e, :c)
            """), {"u": user_hash, "s": source, "e": emotion, "c": confidence})
            conn.commit()
    except Exception as e:
        print(f"DB Error: {e}")

def save_recommendations(user_hash, tasks):
    import json
    try:
        with engine.connect() as conn:
            conn.execute(text("""
                INSERT INTO task_recommendations (user_hash, timestamp, tasks)
                VALUES (:u, NOW(), :t)
            """), {"u": user_hash, "t": json.dumps(tasks)})
            conn.commit()
    except Exception as e:
        print(f"DB Error: {e}")