"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, BookOpen, Users, LogIn, UserPlus, ArrowRight, Shield, Lightbulb, Target } from "lucide-react"

export default function Home() {
  const [activeRole, setActiveRole] = useState<"admin" | "student" | "faculty" | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EduHub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
              Features
            </a>
            <a href="#roles" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
              Roles
            </a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
              Contact
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-12">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary">
                Welcome to Your Learning Platform
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance text-foreground">
              Empower Education with Technology
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              A comprehensive platform for administrators, students, and faculty to collaborate, learn, and grow
              together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-lg bg-card border border-border text-center">
              <Shield className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Secure & Reliable</h3>
              <p className="text-sm text-muted-foreground">Enterprise-grade security for all your data</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border text-center">
              <Lightbulb className="w-10 h-10 text-[#f59e0b] mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Innovative Tools</h3>
              <p className="text-sm text-muted-foreground">Latest technology for modern education</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border text-center">
              <Target className="w-10 h-10 text-[#10b981] mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Goal Oriented</h3>
              <p className="text-sm text-muted-foreground">Achieve educational excellence together</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="py-20 sm:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-header">Choose Your Role</h2>
            <p className="section-subtitle">Select your role to access personalized features and opportunities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Admin Card */}
            <Card className="role-card role-card-admin">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-[#7c3aed]/10">
                    <BarChart3 className="w-6 h-6 text-[#7c3aed]" />
                  </div>
                  <div>
                    <CardTitle>Administrator</CardTitle>
                    <CardDescription>System Management</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Manage users, oversee operations, and maintain platform integrity.
                </p>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#7c3aed] rounded-full"></span>
                    User management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#7c3aed] rounded-full"></span>
                    System analytics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#7c3aed] rounded-full"></span>
                    Compliance reports
                  </li>
                </ul>
                <div className="flex gap-3 pt-4">
                  <Button
                    size="sm"
                    onClick={() => setActiveRole("admin")}
                    className="flex-1 bg-[#7c3aed] hover:bg-[#6d28d9]"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Student Card */}
            <Card className="role-card role-card-student">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-[#06b6d4]/10">
                    <Users className="w-6 h-6 text-[#06b6d4]" />
                  </div>
                  <div>
                    <CardTitle>Student</CardTitle>
                    <CardDescription>Learning & Growth</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Access courses, submit assignments, and track your academic progress.
                </p>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#06b6d4] rounded-full"></span>
                    Course enrollment
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#06b6d4] rounded-full"></span>
                    Progress tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#06b6d4] rounded-full"></span>
                    Resource library
                  </li>
                </ul>
                <div className="flex gap-3 pt-4">
                  <Button
                    size="sm"
                    onClick={() => setActiveRole("student")}
                    className="flex-1 bg-[#06b6d4] hover:bg-[#0891b2]"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Card */}
            <Card className="role-card role-card-faculty">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-[#059669]/10">
                    <BookOpen className="w-6 h-6 text-[#059669]" />
                  </div>
                  <div>
                    <CardTitle>Faculty</CardTitle>
                    <CardDescription>Teaching & Mentoring</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Create courses, manage students, and facilitate online learning.
                </p>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full"></span>
                    Course creation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full"></span>
                    Student management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full"></span>
                    Assessment tools
                  </li>
                </ul>
                <div className="flex gap-3 pt-4">
                  <Button
                    size="sm"
                    onClick={() => setActiveRole("faculty")}
                    className="flex-1 bg-[#059669] hover:bg-[#047857]"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Active Role Modal */}
          {activeRole && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>
                        {activeRole === "admin" && "Administrator Login"}
                        {activeRole === "student" && "Student Login"}
                        {activeRole === "faculty" && "Faculty Login"}
                      </CardTitle>
                      <CardDescription>Enter your credentials to continue</CardDescription>
                    </div>
                    <button onClick={() => setActiveRole(null)} className="text-muted-foreground hover:text-foreground">
                      ✕
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-3 py-2 rounded-lg bg-input border border-border text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      className="w-full px-3 py-2 rounded-lg bg-input border border-border text-sm"
                    />
                  </div>
                  <Button className="w-full" size="lg">
                    Sign In
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Create New Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div>
            <h2 className="section-header">Ready to Get Started?</h2>
            <p className="section-subtitle">Join thousands of educators and students transforming education today</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2">
              Get Started Today <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">© 2025 EduHub. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground transition text-sm">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition text-sm">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition text-sm">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
