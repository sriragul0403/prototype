"use client"

import { Heart, Target, Shield, BookOpen } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Made for Young Minds",
    description: "Simple explanations with colorful illustrations that make civics fun and easy to understand for students in classes 6-8."
  },
  {
    icon: Target,
    title: "Real-World Learning",
    description: "Learn by connecting with actual community problems and understanding which officials can help solve them."
  },
  {
    icon: Shield,
    title: "Safe & Guided",
    description: "Every activity includes safety reminders and encourages involvement of parents or teachers."
  },
  {
    icon: BookOpen,
    title: "Learn by Doing",
    description: "Earn credits and badges by completing lessons and taking safe civic actions with adult guidance."
  }
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why We Built This</span>
            <h2 className="text-3xl md:text-5xl font-bold text-card-foreground mt-4 mb-6 text-balance">
              Empowering Young Citizens
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
              We believe every child should understand how their community works. Our mission is to make civics education engaging, safe, and meaningful for young learners.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-background p-8 rounded-3xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 md:p-12 text-center">
            <blockquote className="text-xl md:text-2xl font-medium text-foreground italic max-w-3xl mx-auto leading-relaxed">
              {'"'}Every student deserves to understand their rights, responsibilities, and the power they have to make their community better.{'"'}
            </blockquote>
            <p className="mt-6 text-muted-foreground">- Our Founding Belief</p>
          </div>
        </div>
      </div>
    </section>
  )
}
