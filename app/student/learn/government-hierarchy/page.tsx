"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import HierarchyVisualizer from "@/components/hierarchy/hierarchy-visualizer"

export default function GovernmentHierarchyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link
              href="/student/learn"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Topics</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">
                Government Hierarchy
              </span>
            </div>

            <div className="w-24" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Introduction */}
        <div className="mb-8 max-w-2xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Explore Tamil Nadu Government Structure
          </h1>
          <p className="text-muted-foreground text-lg">
            Understand how government is organized from the Constitution down to
            your village. Learn whom to approach for different civic issues.
          </p>
        </div>

        {/* Quick Tips */}
        <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 text-sm">
            <p className="font-semibold text-foreground mb-1">Click on Boxes</p>
            <p className="text-muted-foreground text-xs">
              Click any position to see summary information
            </p>
          </div>
          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 text-sm">
            <p className="font-semibold text-foreground mb-1">Expand Sections</p>
            <p className="text-muted-foreground text-xs">
              Use expand icons to see more positions
            </p>
          </div>
          <div className="bg-secondary/10 border border-secondary/20 rounded-2xl p-4 text-sm">
            <p className="font-semibold text-foreground mb-1">Learn More</p>
            <p className="text-muted-foreground text-xs">
              Click "More Info" to see detailed information
            </p>
          </div>
        </div>

        {/* Hierarchy Visualizer */}
        <HierarchyVisualizer topicId="government-hierarchy" />

        {/* Learning Outcome */}
        <div className="mt-12 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 text-center border border-primary/20">
            <h3 className="text-lg font-bold text-foreground mb-3">
              What You'll Learn
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center justify-center gap-2">
                <span className="text-primary">✓</span> How government is organized
                at state, district, and local levels
              </li>
              <li className="flex items-center justify-center gap-2">
                <span className="text-primary">✓</span> Roles and responsibilities
                of different officials
              </li>
              <li className="flex items-center justify-center gap-2">
                <span className="text-primary">✓</span> Whom to approach for
                specific civic issues
              </li>
              <li className="flex items-center justify-center gap-2">
                <span className="text-primary">✓</span> How the legislative and
                administrative branches work
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}
