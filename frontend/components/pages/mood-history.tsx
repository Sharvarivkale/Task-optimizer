"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Download } from "lucide-react"

export function MoodHistory() {
  const [timeRange, setTimeRange] = useState("daily")

  const historyData = [
    { date: "Today", mood: "Motivated", score: 85, tasks: 5, stress: "Low" },
    { date: "Yesterday", mood: "Happy", score: 82, tasks: 6, stress: "Low" },
    { date: "Dec 11", mood: "Neutral", score: 70, tasks: 4, stress: "Medium" },
    { date: "Dec 10", mood: "Motivated", score: 80, tasks: 7, stress: "Low" },
    { date: "Dec 9", mood: "Stressed", score: 55, tasks: 3, stress: "High" },
    { date: "Dec 8", mood: "Happy", score: 78, tasks: 5, stress: "Low" },
    { date: "Dec 7", mood: "Motivated", score: 83, tasks: 6, stress: "Low" },
  ]

  const emotionEmojis: Record<string, string> = {
    Happy: "😊",
    Neutral: "😐",
    Motivated: "💪",
    Stressed: "😰",
    "Burned Out": "😩",
    Frustrated: "😤",
  }

  const stressColors: Record<string, string> = {
    Low: "text-success",
    Medium: "text-warning",
    High: "text-destructive",
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Historical Mood Tracking</h2>
        <p className="text-muted-foreground mt-1">Timeline view of your emotional state and productivity</p>
      </div>

      {/* Time Range Toggle */}
      <div className="flex gap-2 mb-8">
        {["Daily", "Weekly", "Monthly"].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range.toLowerCase())}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === range.toLowerCase()
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-3 mb-8">
        {historyData.map((entry, index) => (
          <Card key={index} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <span className="text-2xl">{emotionEmojis[entry.mood]}</span>
                <div>
                  <p className="font-semibold">{entry.date}</p>
                  <p className="text-sm text-muted-foreground">{entry.mood}</p>
                </div>
              </div>

              <div className="flex items-center gap-8 text-sm">
                <div>
                  <p className="text-muted-foreground">Mood Score</p>
                  <p className="font-bold text-lg">{entry.score}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Tasks</p>
                  <p className="font-bold text-lg">{entry.tasks}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Stress</p>
                  <p className={`font-bold ${stressColors[entry.stress]}`}>{entry.stress}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Download Report */}
      <Card className="p-6 text-center">
        <h3 className="font-semibold mb-4">Download Your Report</h3>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
          <Download size={18} />
          Download PDF Report
        </button>
        <p className="text-xs text-muted-foreground mt-3">Detailed mood analytics and insights for {timeRange} view</p>
      </Card>
    </div>
  )
}
