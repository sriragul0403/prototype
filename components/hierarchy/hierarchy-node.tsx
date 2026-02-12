"use client"

import { motion } from "framer-motion"
import { HierarchyNode as HierarchyNodeType } from "@/lib/government-hierarchy"
import { ChevronDown, ChevronUp } from "lucide-react"

interface HierarchyNodeProps {
  node: HierarchyNodeType
  isSelected: boolean
  onSelect: () => void
  hasChildren: boolean
  isExpanded: boolean
  onToggleExpand: () => void
}

export default function HierarchyNode({
  node,
  isSelected,
  onSelect,
  hasChildren,
  isExpanded,
  onToggleExpand,
}: HierarchyNodeProps) {
  const getDynamicColor = () => {
    const colors: Record<string, { bg: string; border: string; text: string; icon: string }> = {
      "#1e40af": {
        bg: "bg-blue-50 dark:bg-blue-950/30",
        border: "border-blue-300 dark:border-blue-700",
        text: "text-blue-900 dark:text-blue-100",
        icon: "text-blue-500",
      },
      "#7c3aed": {
        bg: "bg-purple-50 dark:bg-purple-950/30",
        border: "border-purple-300 dark:border-purple-700",
        text: "text-purple-900 dark:text-purple-100",
        icon: "text-purple-500",
      },
      "#dc2626": {
        bg: "bg-red-50 dark:bg-red-950/30",
        border: "border-red-300 dark:border-red-700",
        text: "text-red-900 dark:text-red-100",
        icon: "text-red-500",
      },
      "#ea580c": {
        bg: "bg-orange-50 dark:bg-orange-950/30",
        border: "border-orange-300 dark:border-orange-700",
        text: "text-orange-900 dark:text-orange-100",
        icon: "text-orange-500",
      },
      "#059669": {
        bg: "bg-emerald-50 dark:bg-emerald-950/30",
        border: "border-emerald-300 dark:border-emerald-700",
        text: "text-emerald-900 dark:text-emerald-100",
        icon: "text-emerald-500",
      },
      "#2563eb": {
        bg: "bg-blue-50 dark:bg-blue-950/30",
        border: "border-blue-300 dark:border-blue-700",
        text: "text-blue-900 dark:text-blue-100",
        icon: "text-blue-500",
      },
      "#0891b2": {
        bg: "bg-cyan-50 dark:bg-cyan-950/30",
        border: "border-cyan-300 dark:border-cyan-700",
        text: "text-cyan-900 dark:text-cyan-100",
        icon: "text-cyan-500",
      },
      "#16a34a": {
        bg: "bg-green-50 dark:bg-green-950/30",
        border: "border-green-300 dark:border-green-700",
        text: "text-green-900 dark:text-green-100",
        icon: "text-green-500",
      },
    }

    return (
      colors[node.color] || {
        bg: "bg-slate-50 dark:bg-slate-950/30",
        border: "border-slate-300 dark:border-slate-700",
        text: "text-slate-900 dark:text-slate-100",
        icon: "text-slate-500",
      }
    )
  }

  const colorClass = getDynamicColor()

  return (
    <motion.button
      onClick={onSelect}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative group transition-all duration-300
        px-4 md:px-6 py-3 md:py-4 rounded-2xl
        border-2 font-medium
        ${
          isSelected
            ? `${colorClass.bg} ${colorClass.border} ${colorClass.text} shadow-lg shadow-primary/30`
            : `bg-white dark:bg-slate-950 border-border hover:border-primary/50 text-foreground hover:shadow-md hover:shadow-primary/10`
        }
        cursor-pointer
      `}
    >
      {/* Node Content */}
      <div className="flex items-center gap-3">
        {/* Expand/Collapse Icon */}
        {hasChildren && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation()
              onToggleExpand()
            }}
            className="focus:outline-none"
            whileHover={{ scale: 1.1 }}
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-primary" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </motion.button>
        )}

        {/* Node Label */}
        <div className="text-left">
          <div className="font-bold text-sm md:text-base leading-tight">
            {node.label}
          </div>
          <div className="text-xs opacity-75 leading-tight">{node.role}</div>
        </div>
      </div>

      {/* Hover Effect - Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 2 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 px-3 py-1 rounded-lg text-xs whitespace-nowrap pointer-events-none"
      >
        Click to learn more
      </motion.div>
    </motion.button>
  )
}
