"use client"

import { motion } from "framer-motion"
import { ChevronRight, Zap } from "lucide-react"

interface QuizFeaturedCardProps {
  onClick: () => void
}

export default function QuizFeaturedCard({ onClick }: QuizFeaturedCardProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full group bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-pink-500/20 rounded-3xl p-8 border-2 border-purple-400/50 hover:border-purple-400 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer relative overflow-hidden text-left"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl pointer-events-none group-hover:blur-2xl transition-all duration-500" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex items-start gap-6">
        {/* Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/30">
          <Zap className="w-10 h-10 text-white" />
        </div>

        {/* Content */}
        <div className="flex-grow">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent group-hover:opacity-100 transition-opacity">
              Civics Quiz Challenge
            </h3>
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
              NEW
            </span>
          </div>
          <p className="text-foreground/80 text-sm mb-4 max-w-2xl">
            Test your civics knowledge across three difficulty levels and earn certificates! Practice with scenario-based questions and learn how to engage with government effectively.
          </p>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400">
                3 Difficulty Levels
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400">
                E-Certificates
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-500/20 text-pink-600 dark:text-pink-400">
                Integrity Protected
              </span>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <ChevronRight className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:translate-x-2 transition-all flex-shrink-0 mt-2" />
      </div>
    </motion.button>
  )
}
