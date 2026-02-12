"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { quizLevels } from "@/lib/quiz-data"
import { Button } from "@/components/ui/button"
import { ChevronRight, AlertCircle, Clock } from "lucide-react"

interface QuizLevelSelectorProps {
  onSelectLevel: (levelId: string) => void
  onStartQuiz: (levelId: string) => void
}

interface SelectedLevel {
  levelId: string | null
  showDetails: boolean
}

export default function QuizLevelSelector({ onSelectLevel, onStartQuiz }: QuizLevelSelectorProps) {
  const [selected, setSelected] = useState<SelectedLevel>({
    levelId: null,
    showDetails: false
  })

  const handleSelectLevel = (levelId: string) => {
    setSelected({
      levelId,
      showDetails: true
    })
    onSelectLevel(levelId)
  }

  const handleStartQuiz = (levelId: string) => {
    onStartQuiz(levelId)
  }

  return (
    <div className="space-y-6">
      {/* Quiz Info Box */}
      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Quiz Information</h3>
          <p className="text-sm text-blue-800 dark:text-blue-200">
            Complete the quiz to earn certificates! You'll need to reach the passing score. Remain focused during the quiz—integrity monitoring is active.
          </p>
        </div>
      </div>

      {/* Difficulty Levels Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {Object.entries(quizLevels).map(([key, level]) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Object.keys(quizLevels).indexOf(key) * 0.1 }}
          >
            <motion.button
              onClick={() => handleSelectLevel(level.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left rounded-2xl border-2 transition-all duration-300 p-6 ${
                selected.levelId === level.id
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/20"
                  : "border-border hover:border-primary/50 bg-card hover:bg-card/80"
              }`}
            >
              {/* Icon and Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`text-4xl ${level.id === "easy" ? "text-green-500" : level.id === "medium" ? "text-blue-500" : "text-purple-500"}`}>
                  {level.icon}
                </div>
                {selected.levelId === level.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold"
                  >
                    ✓
                  </motion.div>
                )}
              </div>

              {/* Title and Description */}
              <h3 className="font-bold text-lg text-foreground mb-1">{level.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{level.description}</p>

              {/* Stats */}
              <div className="space-y-2 py-4 border-y border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Questions:</span>
                  <span className="font-semibold text-foreground">{level.totalQuestions}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Passing Score:</span>
                  <span className="font-semibold text-foreground">{level.passingScore}/{level.totalQuestions}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{Math.floor(level.timeLimit / 60)} minutes</span>
                </div>
              </div>

              {/* Sample Questions */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Sample Questions:</p>
                <ul className="space-y-1">
                  {level.sampleQuestions.map((q, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground line-clamp-1">
                      • {q}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Start Button */}
      <AnimatePresence>
        {selected.levelId && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex gap-4 justify-center pt-6"
          >
            <Button
              onClick={() => setSelected({ levelId: null, showDetails: false })}
              variant="outline"
              className="px-8"
            >
              Change Level
            </Button>
            <Button
              onClick={() => handleStartQuiz(selected.levelId!)}
              className="px-8 gap-2"
            >
              Start Quiz
              <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
