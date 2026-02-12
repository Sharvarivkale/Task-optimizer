import { TrendingUp, Activity, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your productivity and wellbeing</p>
      </div>

      {/* Status Badges */}
      <div className="flex gap-3 mb-8">
        <Badge className="bg-success text-success-foreground">Emotion Model: Active</Badge>
        <Badge className="bg-primary text-primary-foreground">Accuracy: 92%</Badge>
        <Badge variant="outline">Last Updated: 2 min ago</Badge>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Current Mood */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">Current Mood</h3>
            <div className="text-2xl">😊</div>
          </div>
          <p className="text-2xl font-bold">Motivated</p>
          <p className="text-xs text-muted-foreground mt-2">Confidence: 87%</p>
        </Card>

        {/* Productivity Score */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">Productivity Score</h3>
            <TrendingUp className="text-accent" size={20} />
          </div>
          <p className="text-2xl font-bold">78%</p>
          <p className="text-xs text-muted-foreground mt-2">↑ 12% from last week</p>
        </Card>

        {/* Stress Level */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">Stress Level</h3>
            <Activity className="text-warning" size={20} />
          </div>
          <p className="text-2xl font-bold">Low</p>
          <p className="text-xs text-muted-foreground mt-2">Consistent this week</p>
        </Card>

        {/* Active Recommendations */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">Active Tasks</h3>
            <Zap className="text-success" size={20} />
          </div>
          <p className="text-2xl font-bold">5</p>
          <p className="text-xs text-muted-foreground mt-2">Recommended for you</p>
        </Card>
      </div>

      {/* Mood Trend Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Weekly Mood Trend</h3>
        <div className="h-48 flex items-end justify-between gap-2">
          {[65, 72, 68, 75, 78, 82, 85].map((value, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gradient-to-t from-primary to-accent rounded-t transition-all hover:opacity-80"
                style={{ height: `${value}%` }}
              />
              <p className="text-xs text-muted-foreground mt-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
