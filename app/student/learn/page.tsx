"use client"

import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  ArrowLeft, 
  Building2, 
  Users, 
  Scale, 
  Vote,
  Shield,
  FileText,
  Globe,
  Landmark,
  ChevronRight,
  Star,
  GitBranch,
  Zap
} from "lucide-react"
import Link from "next/link"
import QuizFeaturedCard from "@/components/quiz/quiz-featured-card"

const hierarchyTopic = {
  id: "government-hierarchy",
  title: "Tamil Nadu Government Hierarchy",
  description: "Explore the interactive structure of Tamil Nadu government from Constitution to villages",
  icon: GitBranch,
  color: "bg-chart-4",
  difficulty: "Interactive",
  lessons: 1,
  special: true
}

const topics = [
  {
    id: "what-is-government",
    title: "What is Government?",
    description: "Learn about the basics of government and why we need it",
    icon: Building2,
    color: "bg-primary",
    difficulty: "Easy",
    lessons: 4
  },
  {
    id: "three-branches",
    title: "Three Branches of Government",
    description: "Discover how the government is divided into three parts",
    icon: Landmark,
    color: "bg-accent",
    difficulty: "Easy",
    lessons: 5
  },
  {
    id: "fundamental-rights",
    title: "Our Fundamental Rights",
    description: "Know your rights as a citizen of the country",
    icon: Scale,
    color: "bg-chart-4",
    difficulty: "Medium",
    lessons: 6
  },
  {
    id: "duties-responsibilities",
    title: "Duties & Responsibilities",
    description: "Learn what we should do as good citizens",
    icon: Shield,
    color: "bg-secondary",
    difficulty: "Easy",
    lessons: 4
  },
  {
    id: "local-government",
    title: "Local Government",
    description: "Understand how your local area is managed",
    icon: Users,
    color: "bg-chart-5",
    difficulty: "Medium",
    lessons: 5
  },
  {
    id: "elections",
    title: "Elections & Voting",
    description: "Learn how leaders are chosen through voting",
    icon: Vote,
    color: "bg-primary",
    difficulty: "Medium",
    lessons: 4
  },
  {
    id: "constitution",
    title: "Our Constitution",
    description: "The supreme law of the land explained simply",
    icon: FileText,
    color: "bg-accent",
    difficulty: "Hard",
    lessons: 7
  },
  {
    id: "global-citizenship",
    title: "Being a Global Citizen",
    description: "How we connect with the world around us",
    icon: Globe,
    color: "bg-chart-4",
    difficulty: "Medium",
    lessons: 3
  }
]

export default function LearnCivicsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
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
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground">Learn Civics</span>
            </div>

            <div className="w-24" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Choose a Topic to Learn
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Pick any topic card to start learning! Each topic has fun lessons and quizzes.
          </p>
        </div>

        {/* Featured Hierarchy Section */}
        <div className="mb-16 max-w-7xl mx-auto">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-foreground mb-2">Featured Experience</h2>
            <p className="text-muted-foreground text-sm">Start with our interactive hierarchy explorer</p>
          </div>
          <Link href="/student/learn/government-hierarchy">
            <div className="group bg-gradient-to-br from-chart-4/20 via-primary/10 to-accent/20 rounded-3xl p-8 border-2 border-chart-4/50 hover:border-chart-4 transition-all duration-300 hover:shadow-2xl hover:shadow-chart-4/20 cursor-pointer relative overflow-hidden">
              {/* Background Glow */}
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-chart-4/20 rounded-full blur-3xl pointer-events-none group-hover:blur-2xl transition-all duration-500" />
              
              <div className="relative z-10 flex items-start gap-6">
                {/* Icon */}
                <div className={`w-20 h-20 ${hierarchyTopic.color} rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <hierarchyTopic.icon className="w-10 h-10 text-white" />
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-chart-4 transition-colors">
                      {hierarchyTopic.title}
                    </h3>
                    <span className="bg-gradient-to-r from-chart-4 to-primary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      {hierarchyTopic.difficulty}
                    </span>
                  </div>
                  <p className="text-foreground/80 text-sm mb-4 max-w-2xl">
                    {hierarchyTopic.description}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-chart-4/20 text-chart-4">
                      1 Interactive Experience
                    </span>
                    <span className="text-xs text-muted-foreground">Perfect for learning how Tamil Nadu government works</span>
                  </div>
                </div>

                {/* Arrow */}
                <ChevronRight className="w-6 h-6 text-chart-4 group-hover:translate-x-2 transition-all flex-shrink-0 mt-2" />
              </div>
            </div>
          </Link>
        </div>

        {/* Quiz Featured Card */}
        <div className="mb-16 max-w-7xl mx-auto">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-foreground mb-2">Test Your Knowledge</h2>
            <p className="text-muted-foreground text-sm">Challenge yourself with our interactive civics quiz and earn certificates</p>
          </div>
          <Link href="/student/learn/civics-quiz">
            <QuizFeaturedCard onClick={() => {}} />
          </Link>
        </div>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="flex items-center gap-4">
            <div className="flex-grow h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <span className="text-muted-foreground text-sm font-medium">Regular Topics</span>
            <div className="flex-grow h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
        </div>

        {/* Topic Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {topics.map((topic) => (
            <Link key={topic.id} href={`/student/learn/${topic.id}`}>
              <div className="group bg-card rounded-3xl p-6 border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer h-full flex flex-col relative overflow-hidden">
                {/* Special badge for hierarchy */}
                {topic.special && (
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    Interactive
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 ${topic.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <topic.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {topic.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {topic.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      topic.difficulty === 'Easy' ? 'bg-primary/10 text-primary' :
                      topic.difficulty === 'Medium' ? 'bg-accent/10 text-accent' :
                      topic.difficulty === 'Hard' ? 'bg-destructive/10 text-destructive' :
                      'bg-chart-4/10 text-chart-4'
                    }`}>
                      {topic.difficulty}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {topic.lessons} {topic.lessons === 1 ? 'experience' : 'lessons'}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Progress Encouragement */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-6 text-center">
            <div className="flex justify-center mb-4">
              <Star className="w-8 h-8 text-secondary fill-secondary" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Keep Learning!</h3>
            <p className="text-muted-foreground text-sm">
              Complete topics to earn badges and credits. Remember, learning is more important than marks!
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
