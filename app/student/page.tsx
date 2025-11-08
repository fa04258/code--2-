"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, BarChart3, FileText, Settings, LogOut, Menu, X, Bell, TrendingUp, Clock } from "lucide-react"

export default function StudentPage() {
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

        {sidebarOpen && <p className="px-4 py-2 text-xs text-muted-foreground font-medium">Student Portal</p>}

        <nav className="space-y-2 px-4">
          {[
            { icon: BarChart3, label: "Dashboard", active: true },
            { icon: BookOpen, label: "My Courses" },
            { icon: FileText, label: "Assignments" },
            { icon: TrendingUp, label: "Progress" },
            { icon: Settings, label: "Settings" },
          ].map((item, idx) => (
            <a
              key={idx}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active ? "bg-[#06b6d4] text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
            <h2 className="text-2xl font-bold text-foreground">My Dashboard</h2>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-muted rounded-lg relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-[#06b6d4] flex items-center justify-center text-white font-bold">
                S
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900 border-cyan-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-cyan-900 dark:text-cyan-100">Enrolled Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-cyan-900 dark:text-cyan-50">5</div>
                <p className="text-xs text-cyan-700 dark:text-cyan-300 mt-1">Active this semester</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-green-900 dark:text-green-100">GPA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-900 dark:text-green-50">3.85</div>
                <p className="text-xs text-green-700 dark:text-green-300 mt-1">Excellent standing</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-purple-900 dark:text-purple-100">
                  Pending Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-900 dark:text-purple-50">3</div>
                <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">Due this week</p>
              </CardContent>
            </Card>
          </div>

          {/* Courses and Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Active Courses</CardTitle>
                  <CardDescription>Your current enrollment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Web Development 101", progress: 75, instructor: "Dr. Smith" },
                    { name: "Data Science Basics", progress: 60, instructor: "Prof. Johnson" },
                    { name: "Advanced Algorithms", progress: 85, instructor: "Dr. Williams" },
                  ].map((course, idx) => (
                    <div key={idx} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-foreground">{course.name}</h4>
                        <span className="text-xs bg-[#06b6d4]/10 text-[#06b6d4] px-2 py-1 rounded">
                          {course.progress}%
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{course.instructor}</p>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-[#06b6d4] h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Deadlines</CardTitle>
                  <CardDescription>Next 7 days</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { task: "Assignment 3", date: "Tomorrow", course: "Web Dev" },
                    { task: "Quiz 2", date: "2 days", course: "Data Science" },
                    { task: "Project Submission", date: "5 days", course: "Algorithms" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                      <Clock className="w-4 h-4 text-[#06b6d4] mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{item.task}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                        <span className="text-xs text-[#06b6d4]">{item.course}</span>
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
