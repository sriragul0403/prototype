"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { quizLevels, getQuestionsByLevel, QuizQuestion } from "@/lib/quiz-data"
import { Button } from "@/components/ui/button"
import { AlertCircle, Clock, CheckCircle2, AlertTriangle } from "lucide-react"

interface FullscreenQuizProps {
  levelId: string
  onComplete: (score: number, totalQuestions: number, integrityViolations: number) => void
  onExit: () => void
}

export default function FullscreenQuiz({ levelId, onComplete, onExit }: FullscreenQuizProps) {
  const level = quizLevels[levelId as keyof typeof quizLevels]
  const allQuestions = getQuestionsByLevel(levelId as "easy" | "medium" | "hard")
  
  const [questions] = useState<QuizQuestion[]>(allQuestions.slice(0, level.totalQuestions))
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(level.totalQuestions).fill(-1))
  const [timeLeft, setTimeLeft] = useState(level.timeLimit)
  const [isFullscreen, setIsFullscreen] = useState(true)
  const [integrityViolations, setIntegrityViolations] = useState(0)
  const [showWarning, setShowWarning] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Fullscreen and integrity monitoring
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIntegrityViolations(prev => {
          const newViolations = prev + 1
          if (newViolations === 1) {
            setShowWarning(true)
            setTimeout(() => setShowWarning(false), 4000)
          } else if (newViolations >= 2) {
            handleQuizEnd()
          }
          return newViolations
        })
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIntegrityViolations(prev => {
          const newViolations = prev + 1
          if (newViolations === 1) {
            setShowWarning(true)
            setTimeout(() => setShowWarning(false), 4000)
          } else if (newViolations >= 2) {
            handleQuizEnd()
          }
          return newViolations
        })
      }
    }

    const handleBlur = () => {
      setIntegrityViolations(prev => {
        const newViolations = prev + 1
        if (newViolations === 1) {
          setShowWarning(true)
          setTimeout(() => setShowWarning(false), 4000)
        } else if (newViolations >= 2) {
          handleQuizEnd()
        }
        return newViolations
      })
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    window.addEventListener("blur", handleBlur)

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      window.removeEventListener("blur", handleBlur)
    }
  }, [isFullscreen])

  // Timer
  useEffect(() => {
    if (timeLeft <= 0 && !isSubmitted) {
      handleQuizEnd()
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleQuizEnd()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, isSubmitted])

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIdx] = optionIndex
    setAnswers(newAnswers)
  }

  const handleQuizEnd = useCallback(() => {
    setIsSubmitted(true)
    const score = answers.filter((ans, idx) => ans === questions[idx].correctAnswer).length
    setTimeout(() => {
      onComplete(score, questions.length, integrityViolations)
    }, 500)
  }, [answers, questions, integrityViolations, onComplete])

  const currentQuestion = questions[currentQuestionIdx]
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const timeWarning = timeLeft <= 60

  return (
    <div className="fixed inset-0 bg-background z-[999] flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 p-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <h2 className="font-bold text-lg text-foreground">{level.title}</h2>
          <span className="text-sm text-muted-foreground">
            Question {currentQuestionIdx + 1} of {questions.length}
          </span>
        </div>
        
        <div className={`text-2xl font-bold font-mono px-4 py-2 rounded-lg ${
          timeWarning 
            ? "bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400" 
            : "bg-primary/10 text-primary"
        }`}>
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Warning Banner */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="bg-amber-100 dark:bg-amber-950 border-b-2 border-amber-400 dark:border-amber-600 px-6 py-4 flex items-center gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <div>
              <p className="font-semibold text-amber-900 dark:text-amber-100">Integrity Warning</p>
              <p className="text-sm text-amber-800 dark:text-amber-200">
                Please stay focused on the quiz. Another violation will end your attempt without a certificate.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 flex items-center justify-center">
        <motion.div
          key={currentQuestionIdx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="w-full max-w-2xl"
        >
          {/* Question */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {currentQuestion.question}
            </h3>
            <div className="h-1 w-12 bg-primary rounded-full" />
          </div>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, idx) => (
              <motion.button
                key={idx}
                onClick={() => handleAnswerSelect(idx)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left font-medium ${
                  answers[currentQuestionIdx] === idx
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50 bg-card hover:bg-card/80 text-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center font-bold ${
                    answers[currentQuestionIdx] === idx
                      ? "border-primary bg-primary text-white"
                      : "border-border"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span>{option}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4 justify-between pt-8 border-t border-border">
            <Button
              onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
              disabled={currentQuestionIdx === 0}
              variant="outline"
            >
              Previous
            </Button>

            {/* Progress */}
            <div className="flex gap-1">
              {questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestionIdx(idx)}
                  className={`w-8 h-8 rounded-full font-bold text-xs transition-all ${
                    idx === currentQuestionIdx
                      ? "bg-primary text-white scale-110"
                      : answers[idx] !== -1
                      ? "bg-green-500 text-white"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {currentQuestionIdx === questions.length - 1 ? (
              <Button
                onClick={handleQuizEnd}
                className="gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Submit Quiz
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentQuestionIdx(Math.min(questions.length - 1, currentQuestionIdx + 1))}
              >
                Next
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
