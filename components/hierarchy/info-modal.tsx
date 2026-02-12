"use client"

import { motion } from "framer-motion"
import { HierarchyNode } from "@/lib/government-hierarchy"
import { X, ArrowRight, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

interface InfoModalProps {
  node: HierarchyNode
  onClose: () => void
  onMoreInfo: () => void
}

export default function InfoModal({
  node,
  onClose,
  onMoreInfo,
}: InfoModalProps) {
  const backdropVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  }

  const modalVariants = {
    initial: { opacity: 0, scale: 0.9, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: 20 },
  }

  return (
    <motion.div
      variants={backdropVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        variants={modalVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-950 rounded-3xl shadow-2xl max-w-md w-full border border-border overflow-hidden relative"
      >
        {/* Animated Background Glow */}
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        {/* Header */}
        <div className="relative z-10 bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-6 border-b border-border flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground mb-1">
              {node.label}
            </h3>
            <p className="text-sm text-muted-foreground">{node.role}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="flex-shrink-0 p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 py-6 space-y-6">
          {/* Summary Box */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <p className="font-bold text-foreground text-lg">
                  {node.summary.count}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {node.summary.description}
                </p>
              </div>
            </div>
          </div>

          {/* Key Points */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">
              Key Information
            </h4>
            <ul className="space-y-2">
              {node.details.keyPoints.slice(0, 4).map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Related Roles Preview */}
          {node.details.roles.length > 0 && (
            <div>
              <h4 className="font-semibold text-foreground mb-3">
                Related Positions
              </h4>
              <div className="space-y-2">
                {node.details.roles.slice(0, 2).map((role, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-2 p-2 bg-muted rounded-lg"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                      {role.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {role.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {role.position}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer - Actions */}
        <div className="relative z-10 px-6 py-4 bg-muted/30 border-t border-border flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-medium text-sm transition-colors"
          >
            Close
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onMoreInfo}
            className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            More Info
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Animated Border */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{
            boxShadow: [
              "inset 0 0 0 1px rgba(59, 130, 246, 0.2)",
              "inset 0 0 0 1px rgba(59, 130, 246, 0.4)",
              "inset 0 0 0 1px rgba(59, 130, 246, 0.2)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  )
}
