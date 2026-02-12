from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List

app = FastAPI()

class TaskRequest(BaseModel):
    user_hash: str
    emotion: str
    stress_score: float

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/recommend")
def recommend(request: TaskRequest):
    tasks = []
    emotion = request.emotion.lower()
    stress = request.stress_score
    
    # Logic
    if stress > 80:
        tasks = [
            {"type": "break", "description": "Take a 15 min walk", "priority": "high"},
            {"type": "wellness", "description": "Breathing exercises", "priority": "high"},
            {"type": "admin", "description": "Check emails (light load)", "priority": "low"}
        ]
    elif stress > 50:
        if emotion in ['happy', 'positive']:
            tasks = [
                {"type": "collab", "description": "Team meeting or sync", "priority": "medium"},
                {"type": "admin", "description": "Update documentation", "priority": "medium"}
            ]
        else: # negative/neutral
            tasks = [
                {"type": "admin", "description": "Organize file structure", "priority": "medium"},
                {"type": "learning", "description": "Watch training video", "priority": "low"}
            ]
    else: # Low stress
        if emotion in ['happy', 'positive', 'neutral']:
            tasks = [
                {"type": "focus", "description": "Deep work / Coding", "priority": "high"},
                {"type": "creative", "description": "System Design / Brainstorming", "priority": "high"}
            ]
        else: # sad/angry
            tasks = [
                {"type": "routine", "description": "Code review", "priority": "medium"},
                {"type": "admin", "description": "Clear backlog tickets", "priority": "medium"}
            ]
            
    return {
        "user_hash": request.user_hash,
        "recommendations": tasks
    }
