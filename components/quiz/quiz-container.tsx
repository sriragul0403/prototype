"use client"

import { useState } from "react"
import QuizLevelSelector from "./quiz-level-selector"
import FullscreenQuiz from "./fullscreen-quiz"
import QuizCertificate from "./quiz-certificate"
import { quizLevels, generateCertificateId } from "@/lib/quiz-data"

type QuizState = "selector" | "quiz" | "certificate"

interface QuizContainerProps {
  studentName?: string
  onBack?: () => void
}

export default function QuizContainer({ studentName = "Student", onBack }: QuizContainerProps) {
  const [state, setState] = useState<QuizState>("selector")
  const [selectedLevel, setSelectedLevel] = useState<string>("")
  const [quizResult, setQuizResult] = useState<{
    score: number
    totalQuestions: number
    integrityViolations: number
  } | null>(null)
  const [cooldownTime, setCooldownTime] = useState(0)

  const handleSelectLevel = (levelId: string) => {
    setSelectedLevel(levelId)
  }

  const handleStartQuiz = (levelId: string) => {
    const level = quizLevels[levelId as keyof typeof quizLevels]
    if (cooldownTime > 0) {
      alert(`Please wait ${cooldownTime} seconds before retrying`)
      return
    }
    setSelectedLevel(levelId)
    setState("quiz")
  }

  const handleQuizComplete = (score: number, totalQuestions: number, integrityViolations: number) => {
    const level = quizLevels[selectedLevel as keyof typeof quizLevels]
    const passed = score >= level.passingScore && integrityViolations < 2

    setQuizResult({
      score,
      totalQuestions,
      integrityViolations
    })

    // Set cooldown for retries
    if (!passed) {
      setCooldownTime(30)
      const timer = setInterval(() => {
        setCooldownTime(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    setState("certificate")
  }

  const handleRetry = () => {
    handleStartQuiz(selectedLevel)
  }

  const handleBackToLearning = () => {
    setState("selector")
    setQuizResult(null)
    setSelectedLevel("")
    onBack?.()
  }

  // Render based on state
  if (state === "quiz" && selectedLevel) {
    return (
      <FullscreenQuiz
        levelId={selectedLevel}
        onComplete={handleQuizComplete}
        onExit={() => setState("selector")}
      />
    )
  }

  if (state === "certificate" && quizResult && selectedLevel) {
    const level = quizLevels[selectedLevel as keyof typeof quizLevels]
    const passed = quizResult.score >= level.passingScore && quizResult.integrityViolations < 2

    return (
      <QuizCertificate
        levelId={selectedLevel}
        score={quizResult.score}
        totalQuestions={quizResult.totalQuestions}
        certificateId={passed ? generateCertificateId() : ""}
        studentName={studentName}
        completionDate={new Date()}
        passed={passed}
        onDownload={() => {
          // TODO: Implement certificate download
          alert("Certificate download feature coming soon!")
        }}
        onRetry={handleRetry}
        onBack={handleBackToLearning}
      />
    )
  }

  return (
    <div className="space-y-6">
      <QuizLevelSelector
        onSelectLevel={handleSelectLevel}
        onStartQuiz={handleStartQuiz}
      />
      {cooldownTime > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4 text-center">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Cooldown active: Please wait <span className="font-bold">{cooldownTime}s</span> before retrying
          </p>
        </div>
      )}
    </div>
  )
}
