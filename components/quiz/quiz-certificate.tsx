"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, Share2, CheckCircle2, Trophy } from "lucide-react"
import { quizLevels, formatCertificateDate } from "@/lib/quiz-data"

interface QuizCertificateProps {
  levelId: string
  score: number
  totalQuestions: number
  certificateId: string
  studentName: string
  completionDate: Date
  passed: boolean
  onDownload?: () => void
  onRetry: () => void
  onBack: () => void
}

export default function QuizCertificate({
  levelId,
  score,
  totalQuestions,
  certificateId,
  studentName,
  completionDate,
  passed,
  onDownload,
  onRetry,
  onBack
}: QuizCertificateProps) {
  const level = quizLevels[levelId as keyof typeof quizLevels]
  const percentage = Math.round((score / totalQuestions) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {passed ? (
          <>
            {/* Success Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.6 }}
                className="inline-block mb-4"
              >
                <Trophy className="w-16 h-16 text-yellow-500" />
              </motion.div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                Congratulations!
              </h1>
              <p className="text-xl text-muted-foreground">
                You've successfully completed {level.title}
              </p>
            </motion.div>

            {/* Certificate */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/20 dark:to-amber-950/20 border-4 border-yellow-300 dark:border-yellow-600 rounded-3xl p-12 mb-8 relative overflow-hidden"
            >
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-yellow-400" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-yellow-400" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-yellow-400" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-yellow-400" />

              {/* Certificate Content */}
              <div className="text-center space-y-6 relative z-10">
                <div className="text-yellow-600 dark:text-yellow-400 text-sm font-bold tracking-widest">
                  CERTIFICATE OF ACHIEVEMENT
                </div>

                <h2 className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">
                  {level.certificateName}
                </h2>

                <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-amber-400 mx-auto rounded-full" />

                <div className="space-y-4 text-center">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">This is to certify that</p>
                  <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                    {studentName}
                  </p>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    has successfully completed the {level.title} civics assessment
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 px-8 bg-white/50 dark:bg-black/20 rounded-2xl">
                  <div>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-1">Score</p>
                    <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                      {score}/{totalQuestions}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-1">Percentage</p>
                    <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                      {percentage}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-1">Date</p>
                    <p className="text-xl font-bold text-yellow-900 dark:text-yellow-100">
                      {formatCertificateDate(completionDate).split(" ")[0]}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    Certificate ID: <span className="font-mono font-bold">{certificateId}</span>
                  </p>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    Issued: {formatCertificateDate(completionDate)}
                  </p>
                </div>

                <p className="text-xs text-yellow-700 dark:text-yellow-300 italic pt-4">
                  "Understanding civics strengthens democracy"
                </p>
              </div>
            </motion.div>

            {/* Score Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card border border-border rounded-2xl p-6 mb-8"
            >
              <h3 className="font-bold text-lg text-foreground mb-4">Your Performance</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Correct Answers</span>
                    <span className="font-bold text-green-600 dark:text-green-400">{score}/{totalQuestions}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 pt-4">
                  <div className="bg-primary/10 rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-1">Passing Score Required</p>
                    <p className="text-2xl font-bold text-primary">{level.passingScore}/{totalQuestions}</p>
                  </div>
                  <div className="bg-green-500/10 rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-1">Your Achievement</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ✓ Passed with {score >= level.passingScore ? "flying colors" : "distinction"}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              {onDownload && (
                <Button
                  onClick={onDownload}
                  className="gap-2"
                  variant="outline"
                >
                  <Download className="w-4 h-4" />
                  Download Certificate
                </Button>
              )}
              <Button
                onClick={onBack}
                className="gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Back to Learning
              </Button>
            </motion.div>
          </>
        ) : (
          <>
            {/* Failure State */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-2xl mx-auto"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <div className="w-20 h-20 bg-amber-100 dark:bg-amber-950 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">📚</span>
                </div>
              </motion.div>

              <h2 className="text-3xl font-bold text-foreground mb-2">
                Keep Learning!
              </h2>
              <p className="text-lg text-muted-foreground mb-2">
                You scored {score}/{totalQuestions} ({percentage}%)
              </p>
              <p className="text-muted-foreground mb-8">
                You needed {level.passingScore} correct answers to pass. Don't worry—practice makes perfect!
              </p>

              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">Tips for Next Attempt:</h3>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 text-left">
                  <li>• Review the hierarchy learning module for better understanding</li>
                  <li>• Focus on the concepts mentioned in your wrong answers</li>
                  <li>• Take time to read each question carefully</li>
                  <li>• Come back after you've learned more about civics</li>
                </ul>
              </div>

              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  onClick={onBack}
                  variant="outline"
                >
                  Back to Learning
                </Button>
                <Button
                  onClick={onRetry}
                  className="gap-2"
                >
                  Try Again
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-6">
                Come back in a few minutes to retry this quiz
              </p>
            </motion.div>
          </>
        )}
      </div>
    </div>
  )
}
