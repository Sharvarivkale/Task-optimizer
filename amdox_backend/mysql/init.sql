CREATE DATABASE IF NOT EXISTS amdox_db;
USE amdox_db;

CREATE TABLE IF NOT EXISTS mood_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_hash VARCHAR(64) NOT NULL,
    timestamp DATETIME NOT NULL,
    source ENUM('text', 'face', 'speech') NOT NULL,
    emotion VARCHAR(50) NOT NULL,
    confidence FLOAT,
    INDEX idx_user_time (user_hash, timestamp)
);

CREATE TABLE IF NOT EXISTS stress_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_hash VARCHAR(64) NOT NULL,
    timestamp DATETIME NOT NULL,
    score FLOAT NOT NULL,
    calculation_window VARCHAR(20),
    INDEX idx_stress_user (user_hash, timestamp)
);

CREATE TABLE IF NOT EXISTS task_recommendations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_hash VARCHAR(64) NOT NULL,
    timestamp DATETIME NOT NULL,
    tasks JSON NOT NULL,
    INDEX idx_task_user (user_hash, timestamp)
);

CREATE TABLE IF NOT EXISTS hr_alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_hash VARCHAR(64) NOT NULL,
    timestamp DATETIME NOT NULL,
    alert_reason TEXT NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE,
    INDEX idx_alert_user (user_hash)
);
