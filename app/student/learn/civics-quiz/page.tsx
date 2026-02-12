"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import QuizContainer from "@/components/quiz/quiz-container"

export default function CivicsQuizPage() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/student/learn">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Learn
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-foreground">Civics Quiz Challenge</h1>
            <div className="w-10" />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12">
        {showIntro ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            {/* Intro Section */}
            <div className="text-center mb-12">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <div className="text-6xl">🎯</div>
              </motion.div>
              <h2 className="text-4xl font-bold text-foreground mb-3">
                Test Your Civics Knowledge
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Challenge yourself with engaging civics questions and earn certificates as you progress!
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-3">🌱</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Level 1: Easy</h3>
                <p className="text-sm text-muted-foreground">
                  Foundational concepts perfect for beginners
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-border rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-3">📚</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Level 2: Medium</h3>
                <p className="text-sm text-muted-foreground">
                  Intermediate understanding and applications
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card border border-border rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-3">🚀</div>
                <h3 className="font-bold text-lg text-foreground mb-2">Level 3: Hard</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced scenario-based civic knowledge
                </p>
              </motion.div>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-8 mb-12"
            >
              <h3 className="font-bold text-lg text-blue-900 dark:text-blue-100 mb-4">
                What to Expect
              </h3>
              <ul className="space-y-2 text-blue-800 dark:text-blue-200">
                <li className="flex gap-3">
                  <span>✓</span>
                  <span>Fullscreen quiz mode for focused learning</span>
                </li>
                <li className="flex gap-3">
                  <span>✓</span>
                  <span>Integrity monitoring to ensure honest attempts</span>
                </li>
                <li className="flex gap-3">
                  <span>✓</span>
                  <span>Earn level-specific e-certificates upon success</span>
                </li>
                <li className="flex gap-3">
                  <span>✓</span>
                  <span>Cooldown period between retry attempts</span>
                </li>
                <li className="flex gap-3">
                  <span>✓</span>
                  <span>Clear, friendly feedback and guidance</span>
                </li>
              </ul>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <Button
                onClick={() => setShowIntro(false)}
                size="lg"
                className="px-12 text-lg"
              >
                Start Quiz Challenge
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto"
          >
            <QuizContainer
              studentName="Student"
              onBack={() => setShowIntro(true)}
            />
          </motion.div>
        )}
      </main>
    </div>
  )
}
