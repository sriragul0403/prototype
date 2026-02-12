"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Award,
  Star,
  BookOpen,
  Hand,
  Search,
  Trophy,
  Download,
  Lock,
  CheckCircle,
  Info
} from "lucide-react"
import Link from "next/link"

const badges = [
  {
    id: "first-lesson",
    name: "First Steps",
    description: "Completed your first civics lesson",
    icon: BookOpen,
    color: "bg-primary",
    earned: true,
    earnedDate: "Jan 15, 2024"
  },
  {
    id: "quiz-master",
    name: "Quiz Champion",
    description: "Score 100% on any quiz",
    icon: Trophy,
    color: "bg-secondary",
    earned: false
  },
  {
    id: "five-topics",
    name: "Knowledge Seeker",
    description: "Complete 5 different topics",
    icon: Star,
    color: "bg-accent",
    earned: false
  },
  {
    id: "first-action",
    name: "Active Citizen",
    description: "Submit your first civic action",
    icon: Hand,
    color: "bg-chart-4",
    earned: false
  },
  {
    id: "find-official",
    name: "Problem Solver",
    description: "Use Find Official feature 3 times",
    icon: Search,
    color: "bg-chart-5",
    earned: false
  },
  {
    id: "all-topics",
    name: "Civics Expert",
    description: "Complete all civics topics",
    icon: Award,
    color: "bg-primary",
    earned: false
  }
]

const activityHistory = [
  {
    type: "lesson",
    title: "Completed: What is Government?",
    date: "Jan 15, 2024",
    points: 10
  },
  {
    type: "quiz",
    title: "Quiz Score: 2/3 (What is Government)",
    date: "Jan 15, 2024",
    points: 5
  },
  {
    type: "badge",
    title: "Earned Badge: First Steps",
    date: "Jan 15, 2024",
    points: 15
  }
]

export default function CreditsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'badges' | 'history'>('overview')
  
  const totalPoints = 30
  const lessonsCompleted = 1
  const badgesEarned = 1
  const civicActions = 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-background to-primary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/student/dashboard"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Dashboard</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              <span className="font-bold text-foreground">My Credits</span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Important Notice */}
        <div className="bg-primary/10 border border-primary/30 rounded-2xl p-4 mb-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-foreground font-medium">Remember!</p>
            <p className="text-sm text-muted-foreground">
              Credits and badges are for learning and encouragement only. They are NOT school marks or grades. Learning and participation are what really matter!
            </p>
          </div>
        </div>

        {/* Points Summary Card */}
        <div className="bg-card rounded-3xl p-6 md:p-8 border border-border shadow-lg mb-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary/20 rounded-full mb-4">
              <Star className="w-10 h-10 text-secondary fill-secondary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              {totalPoints}
            </h1>
            <p className="text-muted-foreground text-lg">Learning Points</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary/10 rounded-2xl">
              <BookOpen className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{lessonsCompleted}</div>
              <div className="text-xs text-muted-foreground">Lessons Done</div>
            </div>
            <div className="text-center p-4 bg-accent/10 rounded-2xl">
              <Award className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{badgesEarned}</div>
              <div className="text-xs text-muted-foreground">Badges Earned</div>
            </div>
            <div className="text-center p-4 bg-chart-4/10 rounded-2xl">
              <Hand className="w-6 h-6 text-chart-4 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{civicActions}</div>
              <div className="text-xs text-muted-foreground">Civic Actions</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('badges')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === 'badges'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            All Badges
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === 'history'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Activity History
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Recent Badges */}
            <div className="bg-card rounded-3xl p-6 border border-border">
              <h2 className="text-lg font-bold text-foreground mb-4">Your Badges</h2>
              <div className="flex flex-wrap gap-4">
                {badges.filter(b => b.earned).map((badge) => (
                  <div 
                    key={badge.id}
                    className="flex items-center gap-3 bg-muted/50 px-4 py-3 rounded-2xl"
                  >
                    <div className={`w-10 h-10 ${badge.color} rounded-xl flex items-center justify-center`}>
                      <badge.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{badge.name}</p>
                      <p className="text-xs text-muted-foreground">{badge.earnedDate}</p>
                    </div>
                  </div>
                ))}
                {badges.filter(b => b.earned).length === 0 && (
                  <p className="text-muted-foreground">No badges earned yet. Keep learning!</p>
                )}
              </div>
            </div>

            {/* Progress to Next Badge */}
            <div className="bg-card rounded-3xl p-6 border border-border">
              <h2 className="text-lg font-bold text-foreground mb-4">Next Badge to Earn</h2>
              <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-2xl">
                <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
                  <Trophy className="w-7 h-7 text-secondary" />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-foreground">Quiz Champion</p>
                  <p className="text-sm text-muted-foreground">Score 100% on any quiz</p>
                  <div className="mt-2 h-2 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[66%]" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Best score: 66% - Keep trying!</p>
                </div>
              </div>
            </div>

            {/* Download Report */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-6 border border-primary/20">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-foreground mb-2">Activity Report</h3>
                  <p className="text-sm text-muted-foreground">
                    Download a report of your learning activities to share with your teacher or parents.
                  </p>
                </div>
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex-shrink-0">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Badges Tab */}
        {activeTab === 'badges' && (
          <div className="grid sm:grid-cols-2 gap-4">
            {badges.map((badge) => (
              <div 
                key={badge.id}
                className={`bg-card rounded-2xl p-5 border ${
                  badge.earned ? 'border-primary/30' : 'border-border'
                } ${!badge.earned && 'opacity-60'}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 ${badge.earned ? badge.color : 'bg-muted'} rounded-xl flex items-center justify-center relative`}>
                    <badge.icon className={`w-7 h-7 ${badge.earned ? 'text-white' : 'text-muted-foreground'}`} />
                    {!badge.earned && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-card rounded-full flex items-center justify-center border border-border">
                        <Lock className="w-3 h-3 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-foreground">{badge.name}</p>
                      {badge.earned && <CheckCircle className="w-4 h-4 text-primary" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    {badge.earned && badge.earnedDate && (
                      <p className="text-xs text-primary mt-1">Earned: {badge.earnedDate}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="bg-card rounded-3xl p-6 border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Recent Activity</h2>
            {activityHistory.length > 0 ? (
              <div className="space-y-4">
                {activityHistory.map((activity, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        activity.type === 'lesson' ? 'bg-primary/20' :
                        activity.type === 'quiz' ? 'bg-accent/20' :
                        'bg-secondary/20'
                      }`}>
                        {activity.type === 'lesson' && <BookOpen className="w-5 h-5 text-primary" />}
                        {activity.type === 'quiz' && <CheckCircle className="w-5 h-5 text-accent" />}
                        {activity.type === 'badge' && <Award className="w-5 h-5 text-secondary" />}
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-primary font-bold">+{activity.points}</span>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No activity yet. Start learning to earn points!</p>
                <Link href="/student/learn">
                  <Button className="mt-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Start Learning
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Encouragement Note */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-sm">
            Keep learning and participating! Every effort counts in becoming a good citizen.
          </p>
        </div>
      </main>
    </div>
  )
}
