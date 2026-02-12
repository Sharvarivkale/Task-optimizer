"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, Zap } from "lucide-react"

const mockTasks = [
  {
    id: 1,
    title: "Review Q1 Analytics Report",
    priority: "High",
    reason: "Perfect for your motivated state",
    effort: "Medium",
    duration: "45 min",
    mood: "Motivated",
  },
  {
    id: 2,
    title: "Team Standup Meeting",
    priority: "Medium",
    reason: "Collaborative work recommended",
    effort: "Low",
    duration: "30 min",
    mood: "Motivated",
  },
  {
    id: 3,
    title: "Debug API Integration",
    priority: "High",
    reason: "Requires focus & energy",
    effort: "High",
    duration: "2 hrs",
    mood: "Motivated",
  },
  {
    id: 4,
    title: "Update Documentation",
    priority: "Medium",
    reason: "Manageable task for breaks",
    effort: "Low",
    duration: "30 min",
    mood: "Any",
  },
  {
    id: 5,
    title: "Coffee Break & Stretching",
    priority: "Low",
    reason: "Wellness recommendation",
    effort: "None",
    duration: "15 min",
    mood: "Any",
  },
]

export function TaskRecommendations() {
  const [completedTasks, setCompletedTasks] = useState<number[]>([])

  const toggleTask = (id: number) => {
    setCompletedTasks((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]))
  }

  const priorityColors: Record<string, string> = {
    High: "bg-destructive text-destructive-foreground",
    Medium: "bg-warning text-warning-foreground",
    Low: "bg-accent text-accent-foreground",
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Task Recommendations</h2>
        <p className="text-muted-foreground mt-1">Tasks optimized for your current mood and energy level</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Tasks</p>
          <p className="text-2xl font-bold">{mockTasks.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-success">{completedTasks.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Progress</p>
          <p className="text-2xl font-bold">{Math.round((completedTasks.length / mockTasks.length) * 100)}%</p>
        </Card>
      </div>

      <div className="space-y-4">
        {mockTasks.map((task) => (
          <Card
            key={task.id}
            className={`p-6 cursor-pointer transition-all ${
              completedTasks.includes(task.id) ? "bg-muted/50 opacity-60" : "hover:shadow-lg"
            }`}
            onClick={() => toggleTask(task.id)}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    completedTasks.includes(task.id) ? "bg-success border-success" : "border-border"
                  }`}
                >
                  {completedTasks.includes(task.id) && <CheckCircle2 size={16} className="text-success" />}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className={`font-semibold ${
                        completedTasks.includes(task.id) ? "line-through text-muted-foreground" : ""
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{task.reason}</p>
                  </div>

                  <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
                </div>

                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock size={16} />
                    {task.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap size={16} />
                    {task.effort}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
