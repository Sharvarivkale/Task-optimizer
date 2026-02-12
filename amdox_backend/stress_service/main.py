from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import sqlalchemy
from sqlalchemy import create_engine, text
import os
import datetime

app = FastAPI()

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://user:password@mysql/amdox_db")
engine = create_engine(DATABASE_URL)

class StressRequest(BaseModel):
    user_hash: str

@app.get("/health")
def health():
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return {"status": "ok", "db": "connected"}
    except Exception as e:
        return {"status": "error", "db": str(e)}

@app.post("/compute_stress")
def compute_stress(request: StressRequest):
    try:
        # Fetch events from last 7 days (maximum window)
        # We can do multiple windows: 1h, 24h, 7d
        # We'll calculate a composite score
        
        query = text("""
            SELECT timestamp, emotion, confidence 
            FROM mood_events 
            WHERE user_hash = :uid 
            AND timestamp >= NOW() - INTERVAL 7 DAY
            ORDER BY timestamp DESC
        """)
        
        with engine.connect() as conn:
            result = conn.execute(query, {"uid": request.user_hash}).fetchall()
            
        if not result:
            return {"user_hash": request.user_hash, "stress_score": 0, "level": "low"}
            
        # Basic heuristic
        # Negative emotions: angry, disgust, fear, sad, negative
        # Positive: happy, positive, surprise (maybe)
        # Neutral: neutral
        
        negative_emotions = {'angry', 'disgust', 'fear', 'sad', 'negative', 'surprise'}
        # 'surprise' can be positive or negative, treating as stressor for now if high intensity
        
        score = 0
        total_weight = 0
        
        now = datetime.datetime.now()
        
        for row in result:
            ts = row[0]
            emotion = row[1].lower()
            conf = row[2] or 1.0
            
            # Weight by recency (linear decay over 7 days, stronger weight for recent)
            hours_ago = (now - ts).total_seconds() / 3600
            recency_weight = max(0.1, 1 - (hours_ago / (24 * 7)))
            
            # Short term stress boost (last 1 hour)
            if hours_ago < 1:
                recency_weight *= 2
            
            impact = 0
            if emotion in negative_emotions:
                impact = 100
            elif emotion == 'neutral':
                impact = 10
            else: # happy/positive
                impact = 0
                
            score += impact * conf * recency_weight
            total_weight += conf * recency_weight
            
        final_score = score / total_weight if total_weight > 0 else 0
        final_score = min(100, final_score)
        
        level = "low"
        if final_score > 50: level = "moderate"
        if final_score > 80: level = "high"
        
        # Save score
        insert_sql = text("""
            INSERT INTO stress_scores (user_hash, timestamp, score, calculation_window)
            VALUES (:uid, NOW(), :score, 'composite')
        """)
        with engine.connect() as conn:
            conn.execute(insert_sql, {"uid": request.user_hash, "score": final_score})
            conn.commit()
            
        return {
            "user_hash": request.user_hash, 
            "stress_score": round(final_score, 2), 
            "level": level
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
