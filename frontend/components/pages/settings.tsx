"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lock, Shield } from "lucide-react"

export function Settings() {
  const [role, setRole] = useState("employee")
  const [consents, setConsents] = useState({
    dataCollection: true,
    analytics: true,
    notifications: true,
  })

  const toggleConsent = (key: keyof typeof consents) => {
    setConsents((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Data Privacy & Settings</h2>
        <p className="text-muted-foreground mt-1">Manage your preferences and data security</p>
      </div>

      {/* Privacy Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 border-l-4 border-success">
          <div className="flex items-start gap-4">
            <Shield className="text-success mt-1" size={24} />
            <div>
              <h3 className="font-semibold">Anonymized Data</h3>
              <Badge className="mt-2 bg-success text-success-foreground">Protected</Badge>
              <p className="text-xs text-muted-foreground mt-2">
                Your data is anonymized and cannot be personally identified
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-success">
          <div className="flex items-start gap-4">
            <Lock className="text-success mt-1" size={24} />
            <div>
              <h3 className="font-semibold">Secure Storage</h3>
              <Badge className="mt-2 bg-success text-success-foreground">Encrypted</Badge>
              <p className="text-xs text-muted-foreground mt-2">
                All data is encrypted with industry-standard protocols
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Consent Toggles */}
      <Card className="p-6 mb-8">
        <h3 className="font-semibold mb-6">Data Collection Preferences</h3>
        <div className="space-y-4">
          {Object.entries(consents).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</p>
                <p className="text-xs text-muted-foreground mt-1">Allow Amdox to collect {key.toLowerCase()}</p>
              </div>
              <button
                onClick={() => toggleConsent(key as keyof typeof consents)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  value ? "bg-success" : "bg-border"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    value ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Role-Based Access */}
      <Card className="p-6">
        <h3 className="font-semibold mb-6">Role-Based Access Control</h3>
        <div className="space-y-3">
          {["Employee", "Manager", "HR Admin"].map((roleOption) => (
            <label
              key={roleOption}
              className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30 transition-colors"
            >
              <input
                type="radio"
                name="role"
                value={roleOption.toLowerCase()}
                checked={role === roleOption.toLowerCase()}
                onChange={(e) => setRole(e.target.value)}
                className="w-4 h-4"
              />
              <div>
                <p className="font-medium">{roleOption}</p>
                <p className="text-xs text-muted-foreground">
                  {roleOption === "Employee"
                    ? "View your personal mood and recommendations"
                    : roleOption === "Manager"
                      ? "View team insights and stress indicators"
                      : "Access HR dashboard and alerts"}
                </p>
              </div>
            </label>
          ))}
        </div>
      </Card>

      {/* Support */}
      <Card className="mt-8 p-6 bg-accent/5 border-2 border-accent">
        <h3 className="font-semibold mb-2">Need Help?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Contact our support team for questions about privacy, data handling, or features.
        </p>
        <a
          href="mailto:support@amdox.in"
          className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity"
        >
          Contact Support
        </a>
      </Card>
    </div>
  )
}
