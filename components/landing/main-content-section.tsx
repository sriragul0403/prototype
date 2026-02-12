"use client"

import { Button } from "@/components/ui/button"
import { GraduationCap, Newspaper, ArrowRight, Users, BookOpen, Award, Shield } from "lucide-react"
import Link from "next/link"

export function MainContentSection() {
  return (
    <section id="main-content" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get Started</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
              Choose Your Path
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              Whether you want to learn civics through fun lessons or stay updated with current events, we have you covered!
            </p>
          </div>

          {/* Two Main Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Learning Section Card */}
            <div className="group relative bg-gradient-to-br from-primary/5 via-card to-primary/10 rounded-3xl p-8 md:p-10 border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-10 h-10 text-primary-foreground" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Learning Section
                </h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Interactive civics lessons designed for students in Class 6-8. Learn about government, rights, and how to be an active citizen!
                </p>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-foreground">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span>Fun topic cards with illustrations</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Find the right official for problems</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Award className="w-5 h-5 text-primary" />
                    <span>Earn badges and credits</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Shield className="w-5 h-5 text-primary" />
                    <span>Safe with parent/teacher guidance</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link href="/student">
                  <Button 
                    size="lg" 
                    className="w-full md:w-auto text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30 group-hover:shadow-xl group-hover:shadow-primary/40 transition-all"
                  >
                    Start Learning
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Information Section Card */}
            <div className="group relative bg-gradient-to-br from-accent/5 via-card to-accent/10 rounded-3xl p-8 md:p-10 border-2 border-accent/20 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform duration-300">
                  <Newspaper className="w-10 h-10 text-accent-foreground" />
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Public Administration Info
                </h3>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Explore an interactive map of Tamil Nadu to learn about government officials and administrative structure.
                </p>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-foreground">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <span>Interactive district map</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Users className="w-5 h-5 text-accent" />
                    <span>Know your officials</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span>Administrative hierarchy</span>
                  </div>
                  <div className="flex items-center gap-3 text-foreground">
                    <Shield className="w-5 h-5 text-accent" />
                    <span>Neutral, factual information</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link href="/live-politics">
                  <Button 
                    size="lg" 
                    className="w-full md:w-auto text-lg px-8 py-6 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/30 group-hover:shadow-xl group-hover:shadow-accent/40 transition-all"
                  >
                    Explore Map
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
