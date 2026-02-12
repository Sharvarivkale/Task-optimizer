from celery_app import celery_app
from sqlalchemy import create_engine, text
import os

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://user:password@mysql/amdox_db")
engine = create_engine(DATABASE_URL)

@celery_app.task(name="worker.check_hr_alerts")
def check_hr_alerts(user_hash):
    # Logic: Check if recent stress scores are consistently high (> 80)
    try:
        with engine.connect() as conn:
            # Check last 3 scores
            result = conn.execute(text("""
                SELECT score FROM stress_scores 
                WHERE user_hash = :u 
                ORDER BY timestamp DESC LIMIT 3
            """), {"u": user_hash}).fetchall()
            
            if len(result) >= 3:
                scores = [r[0] for r in result]
                if all(s > 80 for s in scores):
                    # Trigger Alert
                    # Check if active alert exists
                    existing = conn.execute(text("""
                        SELECT id FROM hr_alerts 
                        WHERE user_hash = :u AND is_resolved = FALSE
                    """), {"u": user_hash}).fetchone()
                    
                    if not existing:
                        conn.execute(text("""
                            INSERT INTO hr_alerts (user_hash, timestamp, alert_reason)
                            VALUES (:u, NOW(), 'High stress detected continuously')
                        """), {"u": user_hash})
                        conn.commit()
                        print(f"ALERT: HR Alert created for {user_hash}")
    except Exception as e:
        print(f"Worker Error: {e}")
