"use client"

import { Moon, Sun, Home, Brain, CheckSquare, AlertCircle, BarChart3, History, Settings } from "lucide-react"

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: string) => void
  darkMode: boolean
  setDarkMode: (mode: boolean) => void
}

export function Sidebar({ currentPage, setCurrentPage, darkMode, setDarkMode }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "emotion", label: "Emotion Detection", icon: Brain },
    { id: "tasks", label: "Task Recommendations", icon: CheckSquare },
    { id: "alerts", label: "Stress & Alerts", icon: AlertCircle },
    { id: "analytics", label: "Team Analytics", icon: BarChart3 },
    { id: "history", label: "Mood History", icon: History },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sidebar-primary">Amdox</h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1">AI That Understands People at Work</p>
      </div>

      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <div className="pt-4 border-t border-sidebar-border">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <div className="text-xs text-sidebar-foreground/50 px-4 py-3 mt-4">
          <p className="font-semibold mb-1">Support</p>
          <p>support@amdox.in</p>
        </div>
      </div>
    </aside>
  )
}
