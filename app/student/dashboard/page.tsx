"use client"

import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  Search, 
  Hand, 
  Award, 
  LogOut, 
  User,
  Shield,
  Sparkles
} from "lucide-react"
import Link from "next/link"

const mainActions = [
  {
    title: "Learn Civics",
    description: "Fun lessons about government and citizenship",
    icon: BookOpen,
    href: "/student/learn",
    color: "bg-primary",
    shadowColor: "shadow-primary/30"
  },
  {
    title: "Find Correct Official",
    description: "Discover who can help with community problems",
    icon: Search,
    href: "/student/find-official",
    color: "bg-accent",
    shadowColor: "shadow-accent/30"
  },
  {
    title: "My Civic Action",
    description: "Record your community participation activities",
    icon: Hand,
    href: "/student/civic-action",
    color: "bg-chart-4",
    shadowColor: "shadow-chart-4/30"
  },
  {
    title: "My Credits",
    description: "View your badges and learning progress",
    icon: Award,
    href: "/student/credits",
    color: "bg-secondary",
    shadowColor: "shadow-secondary/30"
  }
]

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground hidden sm:block">Civics for Young Citizens</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Demo Student</span>
              </div>
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <LogOut className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Welcome Back!</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Hello, Young Citizen!
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            What would you like to learn today? Choose an activity below to get started.
          </p>
        </div>

        {/* Main Action Buttons - Big Cards */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {mainActions.map((action, index) => (
            <Link key={index} href={action.href}>
              <div className={`group relative bg-card rounded-3xl p-8 border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl ${action.shadowColor} cursor-pointer overflow-hidden h-full`}>
                {/* Background Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${action.color} opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${action.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${action.shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                    <action.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-card rounded-3xl p-6 max-w-4xl mx-auto border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">Your Progress</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary/10 rounded-2xl">
              <div className="text-2xl md:text-3xl font-bold text-primary">0</div>
              <div className="text-sm text-muted-foreground">Topics Completed</div>
            </div>
            <div className="text-center p-4 bg-accent/10 rounded-2xl">
              <div className="text-2xl md:text-3xl font-bold text-accent">0</div>
              <div className="text-sm text-muted-foreground">Badges Earned</div>
            </div>
            <div className="text-center p-4 bg-secondary rounded-2xl">
              <div className="text-2xl md:text-3xl font-bold text-secondary-foreground">0</div>
              <div className="text-sm text-muted-foreground">Civic Actions</div>
            </div>
          </div>
        </div>

        {/* Safety Reminder */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-1">Safety First!</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Remember: Always involve your parent or teacher when doing civic activities. Never share personal information online, and never go anywhere alone for civic actions.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
