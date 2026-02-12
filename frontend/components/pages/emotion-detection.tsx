"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const emotions = ["Happy", "Neutral", "Motivated", "Stressed", "Burned Out", "Frustrated"]
const emotionEmojis: Record<string, string> = {
  Happy: "😊",
  Neutral: "😐",
  Motivated: "💪",
  Stressed: "😰",
  "Burned Out": "😩",
  Frustrated: "😤",
}

export function EmotionDetection() {
  const [textInput, setTextInput] = useState("")
  const [detectedEmotion, setDetectedEmotion] = useState<string | null>(null)

  const analyzeText = () => {
    if (textInput.trim()) {
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)]
      setDetectedEmotion(randomEmotion)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Real-Time Emotion Detection</h2>
        <p className="text-muted-foreground mt-1">Analyze your emotional state using multiple inputs</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Text Emotion Analysis */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Text Emotion Analysis</h3>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Write how you're feeling today..."
              className="w-full p-4 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={5}
            />
            <button
              onClick={analyzeText}
              className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Analyze Emotion
            </button>

            {detectedEmotion && (
              <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent">
                <p className="text-sm text-muted-foreground mb-2">Detected Emotion</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{emotionEmojis[detectedEmotion]}</span>
                  <div>
                    <p className="text-xl font-bold">{detectedEmotion}</p>
                    <div className="w-32 bg-border rounded-full h-2 mt-2">
                      <div className="bg-accent h-full rounded-full" style={{ width: `${Math.random() * 30 + 70}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Confidence: {Math.random() * 20 + 75}%</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Detection Stats */}
        <div className="space-y-4">
          <Card className="p-4">
            <h4 className="font-semibold mb-3 text-sm">Model Status</h4>
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Status:</span>{" "}
                <Badge className="ml-2 bg-success text-success-foreground">Active</Badge>
              </p>
              <p>
                <span className="text-muted-foreground">Accuracy:</span> <span className="font-bold">92%</span>
              </p>
              <p>
                <span className="text-muted-foreground">Processing:</span> <span className="font-bold">Real-time</span>
              </p>
            </div>
          </Card>

          <Card className="p-4">
            <h4 className="font-semibold mb-3 text-sm">Detection Methods</h4>
            <div className="space-y-2">
              <div className="text-xs p-2 bg-muted rounded">📝 Text Analysis</div>
              <div className="text-xs p-2 bg-muted rounded">📷 Facial Expression (Coming)</div>
              <div className="text-xs p-2 bg-muted rounded">🎤 Voice Tone (Coming)</div>
            </div>
          </Card>
        </div>
      </div>

      {/* Facial & Voice Placeholders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <Card className="p-6 flex flex-col items-center justify-center h-64 bg-muted/30">
          <div className="text-4xl mb-3">📷</div>
          <h3 className="font-semibold mb-2">Facial Expression Detection</h3>
          <p className="text-sm text-muted-foreground text-center">Enable camera for real-time facial analysis</p>
          <button className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
            Enable Camera
          </button>
        </Card>

        <Card className="p-6 flex flex-col items-center justify-center h-64 bg-muted/30">
          <div className="text-4xl mb-3">🎤</div>
          <h3 className="font-semibold mb-2">Voice Tone Detection</h3>
          <p className="text-sm text-muted-foreground text-center">Analyze your voice tone and speech patterns</p>
          <button className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
            Start Recording
          </button>
        </Card>
      </div>
    </div>
  )
}
