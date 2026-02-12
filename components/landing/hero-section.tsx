"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Users, Building2, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary/10 via-background to-secondary/20">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-secondary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl" />
        
        {/* Floating Icons */}
        <div className="absolute top-1/4 left-[15%] animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="bg-card p-4 rounded-2xl shadow-lg">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div className="absolute top-1/3 right-[10%] animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}>
          <div className="bg-card p-4 rounded-2xl shadow-lg">
            <Building2 className="w-8 h-8 text-accent" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-[10%] animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
          <div className="bg-card p-4 rounded-2xl shadow-lg">
            <Users className="w-8 h-8 text-secondary" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">For Students in Class 6-8</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Learn How Your
            <span className="text-primary block mt-2">Government Works!</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            Discover civics through fun lessons, find the right officials for community problems, and earn badges as you learn to be an active citizen!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30"
              onClick={() => document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Start Learning
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 rounded-full border-2 border-foreground/20 hover:bg-foreground/5 bg-transparent"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">20+</div>
              <div className="text-sm text-muted-foreground">Civics Topics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent">50+</div>
              <div className="text-sm text-muted-foreground">Fun Quizzes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary-foreground">15+</div>
              <div className="text-sm text-muted-foreground">Badges to Earn</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
