"use client"

import { motion } from "framer-motion"
import { HierarchyNode } from "@/lib/government-hierarchy"
import { X, Briefcase, Users, FileText, Award } from "lucide-react"
import { useEffect } from "react"

interface DetailPanelProps {
  node: HierarchyNode
  onClose: () => void
}

export default function DetailPanel({ node, onClose }: DetailPanelProps) {
  // Lock scroll when panel is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  const panelVariants = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
  }

  const backdropVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  }

  return (
    <>
      {/* Backdrop */}
      <motion.div
        variants={backdropVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
      />

      {/* Side Panel */}
      <motion.div
        variants={panelVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white dark:bg-slate-950 shadow-2xl z-50 flex flex-col border-l border-border overflow-hidden rounded-l-3xl sm:rounded-l-none"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-6 border-b border-border flex items-start justify-between backdrop-blur-sm">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground mb-1">
              {node.label}
            </h2>
            <p className="text-sm text-muted-foreground">{node.details.title}</p>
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

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent">
          <div className="px-6 py-6 space-y-8">
            {/* Main Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-primary/5 border border-primary/20 rounded-2xl p-4"
            >
              <p className="text-sm leading-relaxed text-foreground">
                {node.details.description}
              </p>
            </motion.div>

            {/* Key Points Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">
                  Key Functions
                </h3>
              </div>
              <ul className="space-y-3">
                {node.details.keyPoints.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    className="flex gap-3 text-sm text-muted-foreground bg-muted/40 p-3 rounded-lg hover:bg-muted/60 transition-colors"
                  >
                    <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Roles Section */}
            {node.details.roles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">
                    Positions & Roles ({node.details.roles.length})
                  </h3>
                </div>
                <div className="space-y-4">
                  {node.details.roles.map((role, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + idx * 0.08 }}
                      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
                    >
                      {/* Role Header */}
                      <div className="p-4 border-b border-border bg-muted/30">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">
                            {role.name.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-foreground">
                              {role.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {role.position}
                            </p>
                            {role.portfolio && (
                              <p className="text-xs text-primary mt-1">
                                Portfolio: {role.portfolio}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <div className="p-4 space-y-2">
                        <div className="flex items-center gap-2 mb-3">
                          <Briefcase className="w-4 h-4 text-accent" />
                          <span className="text-xs font-semibold text-muted-foreground">
                            RESPONSIBILITIES
                          </span>
                        </div>
                        <ul className="space-y-2">
                          {role.responsibilities.map((resp, respIdx) => (
                            <li
                              key={respIdx}
                              className="text-xs text-muted-foreground flex gap-2"
                            >
                              <span className="text-primary">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Additional Info Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-accent/5 border border-accent/20 rounded-2xl p-4"
            >
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2 text-sm">
                    Understanding This Role
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This role is crucial in how the government serves its people.
                    Understanding these positions helps you know whom to approach
                    for different civic issues.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Learning Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-secondary/10 border border-secondary/30 rounded-2xl p-4 mb-6"
            >
              <h4 className="font-semibold text-foreground mb-3 text-sm">
                How This Helps You
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-secondary">✓</span>
                  <span>Know who handles different civic issues</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-secondary">✓</span>
                  <span>Understand government decision-making</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-secondary">✓</span>
                  <span>Learn how to be an engaged citizen</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gradient-to-t from-background to-transparent p-6 border-t border-border">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-colors"
          >
            Close Panel
          </motion.button>
        </div>
      </motion.div>
    </>
  )
}
