"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

export function TeamAnalytics() {
  const [department, setDepartment] = useState("all")
  const [dateRange, setDateRange] = useState("week")

  const departments = ["All Departments", "Engineering", "Design", "Product", "Sales"]
  const dateRanges = ["Day", "Week", "Month"]

  const moodData = {
    Happy: 35,
    Motivated: 28,
    Neutral: 22,
    Stressed: 10,
    "Burned Out": 3,
    Frustrated: 2,
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Team Mood Analytics</h2>
        <p className="text-muted-foreground mt-1">Aggregate insights into team wellbeing and productivity</p>
      </div>

      {/* Filters */}
      <div className="flex gap-6 mb-8 flex-wrap">
        <div>
          <label className="block text-sm font-medium mb-2">Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-input text-foreground"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept.toLowerCase()}>
                {dept}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Date Range</label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-input text-foreground"
          >
            {dateRanges.map((range) => (
              <option key={range} value={range.toLowerCase()}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Mood Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-6">Team Mood Distribution</h3>
          <div className="space-y-4">
            {Object.entries(moodData).map(([mood, percentage]) => (
              <div key={mood}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">{mood}</span>
                  <span className="text-sm font-bold">{percentage}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Team Morale Score */}
        <Card className="p-6 flex flex-col items-center justify-center">
          <h3 className="text-lg font-bold mb-4">Team Morale Score</h3>
          <div className="text-6xl font-bold text-primary">8.2</div>
          <p className="text-muted-foreground mt-2">Out of 10</p>
          <div className="mt-4 px-4 py-2 bg-success/10 rounded-full">
            <p className="text-sm text-success font-medium">↑ 5% from last week</p>
          </div>
        </Card>
      </div>

      {/* Productivity vs Mood Trend */}
      <Card className="p-6">
        <h3 className="text-lg font-bold mb-6">Productivity vs Mood Trend</h3>
        <div className="h-64 flex items-end justify-between gap-2 mb-6">
          {[
            { mood: 65, productivity: 70 },
            { mood: 72, productivity: 75 },
            { mood: 68, productivity: 65 },
            { mood: 75, productivity: 80 },
            { mood: 78, productivity: 85 },
            { mood: 82, productivity: 88 },
            { mood: 85, productivity: 90 },
          ].map((data, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex gap-2">
                <div
                  className="flex-1 bg-accent rounded-t transition-all"
                  style={{ height: `${data.mood}%` }}
                  title="Mood"
                />
                <div
                  className="flex-1 bg-primary rounded-t transition-all"
                  style={{ height: `${data.productivity}%` }}
                  title="Productivity"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
              </p>
            </div>
          ))}
        </div>
        <div className="flex gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent rounded" />
            <span>Team Mood</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded" />
            <span>Productivity</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
