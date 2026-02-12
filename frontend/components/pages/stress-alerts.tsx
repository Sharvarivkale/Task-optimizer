import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, AlertCircle } from "lucide-react"

const mockAlerts = [
  {
    id: 1,
    severity: "Low",
    title: "Mild Stress Detected",
    duration: "2 hours",
    action: "Take a short break and practice breathing exercises",
    icon: AlertCircle,
  },
  {
    id: 2,
    severity: "Medium",
    title: "Elevated Stress Levels",
    duration: "4 hours",
    action: "Recommend manager check-in and task redistribution",
    icon: AlertTriangle,
  },
  {
    id: 3,
    severity: "Low",
    title: "Normal Productivity",
    duration: "Stable",
    action: "Continue current pace, maintain hydration",
    icon: AlertCircle,
  },
]

export function StressAlerts() {
  const severityColors: Record<string, { bg: string; badge: string }> = {
    Low: { bg: "border-l-4 border-warning", badge: "bg-warning text-warning-foreground" },
    Medium: { bg: "border-l-4 border-destructive", badge: "bg-destructive text-destructive-foreground" },
    Critical: { bg: "border-l-4 border-destructive", badge: "bg-destructive text-destructive-foreground" },
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Stress & Burnout Alerts</h2>
        <p className="text-muted-foreground mt-1">Real-time monitoring of stress indicators and recommendations</p>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Current Status</p>
          <p className="text-xl font-bold text-success mt-2">Healthy</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Alerts This Week</p>
          <p className="text-xl font-bold mt-2">2</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Avg. Daily Stress</p>
          <p className="text-xl font-bold mt-2">Low</p>
        </Card>
      </div>

      {/* Alert List */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg mb-4">Recent Alerts</h3>
        {mockAlerts.map((alert) => {
          const Icon = alert.icon
          const colors = severityColors[alert.severity]
          return (
            <Card key={alert.id} className={`p-6 ${colors.bg}`}>
              <div className="flex items-start gap-4">
                <Icon className="text-muted-foreground mt-1" size={24} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{alert.title}</h3>
                    <Badge className={colors.badge}>{alert.severity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Duration: {alert.duration}</p>
                  <div className="p-3 bg-muted rounded text-sm">
                    <p className="font-medium">Recommended Action:</p>
                    <p className="text-muted-foreground mt-1">{alert.action}</p>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* HR Notification Section */}
      <Card className="mt-8 p-6 border-2 border-accent">
        <h3 className="font-semibold mb-4">HR Manager View</h3>
        <p className="text-sm text-muted-foreground mb-4">Notification Badge: 1 critical alert for immediate action</p>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
          View HR Dashboard
        </button>
      </Card>
    </div>
  )
}
