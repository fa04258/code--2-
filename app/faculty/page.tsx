"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, FileText, Settings, LogOut, Menu, X, Bell, Plus, Award, CheckCircle } from "lucide-react"

export default function FacultyPage() {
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

        {sidebarOpen && <p className="px-4 py-2 text-xs text-muted-foreground font-medium">Faculty Portal</p>}

        <nav className="space-y-2 px-4">
          {[
            { icon: BookOpen, label: "My Courses", active: true },
            { icon: Users, label: "Students" },
            { icon: FileText, label: "Assessments" },
            { icon: Award, label: "Grades" },
            { icon: Settings, label: "Settings" },
          ].map((item, idx) => (
            <a
              key={idx}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active ? "bg-[#059669] text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
            <h2 className="text-2xl font-bold text-foreground">Faculty Dashboard</h2>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-muted rounded-lg relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-[#059669] flex items-center justify-center text-white font-bold">
                F
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border-emerald-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                  Teaching Courses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-emerald-900 dark:text-emerald-50">4</div>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">This semester</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-teal-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-teal-900 dark:text-teal-100">Total Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-teal-900 dark:text-teal-50">142</div>
                <p className="text-xs text-teal-700 dark:text-teal-300 mt-1">Across all courses</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-lime-50 to-lime-100 dark:from-lime-950 dark:to-lime-900 border-lime-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-lime-900 dark:text-lime-100">
                  Pending Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-lime-900 dark:text-lime-50">28</div>
                <p className="text-xs text-lime-700 dark:text-lime-300 mt-1">To be graded</p>
              </CardContent>
            </Card>
          </div>

          {/* Courses and Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Teaching Courses</CardTitle>
                      <CardDescription>Manage your courses</CardDescription>
                    </div>
                    <Button size="sm" className="bg-[#059669] hover:bg-[#047857] gap-2">
                      <Plus className="w-4 h-4" />
                      New Course
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Web Development 101", students: 35, submissions: 28 },
                    { name: "Mobile App Development", students: 28, submissions: 24 },
                    { name: "Cloud Computing Basics", students: 42, submissions: 38 },
                    { name: "Advanced Python", students: 37, submissions: 34 },
                  ].map((course, idx) => (
                    <div key={idx} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-foreground">{course.name}</h4>
                        <span className="text-xs bg-[#059669]/10 text-[#059669] px-2 py-1 rounded">
                          {course.submissions}/{course.students}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{course.students} Students</span>
                        <span>{course.submissions} Submissions</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { icon: FileText, label: "Create Assignment", color: "bg-[#059669]" },
                    { icon: Users, label: "View Submissions" },
                    { icon: Award, label: "Post Grades" },
                    { icon: CheckCircle, label: "Mark Attendance" },
                  ].map((action, idx) => (
                    <Button
                      key={idx}
                      variant={idx === 0 ? "default" : "outline"}
                      className={`w-full justify-start gap-2 ${idx === 0 ? "bg-[#059669] hover:bg-[#047857]" : ""}`}
                    >
                      <action.icon className="w-4 h-4" />
                      {action.label}
                    </Button>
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
