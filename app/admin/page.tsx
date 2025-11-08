"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart3,
  Users,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Plus,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-50 dark:bg-slate-900 border-r border-border transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-20"
        } z-40`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="SCNBCP Logo" className="w-10 h-10 object-contain" />
            {sidebarOpen && <h1 className="text-sm font-bold text-foreground whitespace-nowrap">SCNBCP</h1>}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-muted rounded-lg">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {sidebarOpen && <p className="px-4 py-2 text-xs text-muted-foreground font-medium">Admin Panel</p>}

        <nav className="space-y-2 px-4">
          {[
            { icon: BarChart3, label: "Dashboard", active: true },
            { icon: Users, label: "Manage Users" },
            { icon: FileText, label: "View Reports" },
            { icon: Settings, label: "Settings" },
          ].map((item, idx) => (
            <a
              key={idx}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active ? "bg-[#7c3aed] text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </a>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <button className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg w-full transition-colors">
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-20"}`}>
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex items-center justify-between px-8 py-4">
            <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-muted rounded-lg relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-[#7c3aed] flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-blue-900 dark:text-blue-100">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-900 dark:text-blue-50">2,543</div>
                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">+12% from last month</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 border-amber-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-amber-900 dark:text-amber-100">
                  Active Sessions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-amber-900 dark:text-amber-50">1,234</div>
                <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">Currently online</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900 border-rose-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-rose-900 dark:text-rose-100">System Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-rose-900 dark:text-rose-50">3</div>
                <p className="text-xs text-rose-700 dark:text-rose-300 mt-1">Require attention</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Quick Actions</CardTitle>
                      <CardDescription>Manage system operations</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start gap-2 bg-[#7c3aed] hover:bg-[#6d28d9] h-auto py-3">
                    <Plus className="w-4 h-4" />
                    Add New User
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3 bg-transparent">
                    <FileText className="w-4 h-4" />
                    Generate System Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3 bg-transparent">
                    <Settings className="w-4 h-4" />
                    System Settings
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Last 5 actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { label: "User created", time: "2h ago", icon: CheckCircle },
                    { label: "Report generated", time: "4h ago", icon: CheckCircle },
                    { label: "System backup", time: "1d ago", icon: CheckCircle },
                    { label: "Alert triggered", time: "2d ago", icon: AlertCircle },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <item.icon className="w-4 h-4 text-[#7c3aed] mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
