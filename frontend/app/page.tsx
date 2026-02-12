"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/pages/dashboard"
import { EmotionDetection } from "@/components/pages/emotion-detection"
import { TaskRecommendations } from "@/components/pages/task-recommendations"
import { StressAlerts } from "@/components/pages/stress-alerts"
import { TeamAnalytics } from "@/components/pages/team-analytics"
import { MoodHistory } from "@/components/pages/mood-history"
import { Settings } from "@/components/pages/settings"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <main className="flex-1 overflow-auto">
          {currentPage === "dashboard" && <Dashboard />}
          {currentPage === "emotion" && <EmotionDetection />}
          {currentPage === "tasks" && <TaskRecommendations />}
          {currentPage === "alerts" && <StressAlerts />}
          {currentPage === "analytics" && <TeamAnalytics />}
          {currentPage === "history" && <MoodHistory />}
          {currentPage === "settings" && <Settings />}
        </main>
      </div>
    </div>
  )
}
