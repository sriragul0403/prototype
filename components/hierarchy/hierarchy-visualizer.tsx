"use client"

// Hierarchy Visualizer - Fixed imports
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { governmentHierarchy } from "@/lib/government-hierarchy"
import { hierarchyAnimations } from "@/lib/hierarchy-animations"
import NodeComponent from "./hierarchy-node"
import InfoModal from "./info-modal"
import DetailPanel from "./detail-panel"

interface HierarchyVisualizerProps {
  topicId?: string
  className?: string
}

export default function HierarchyVisualizer({
  topicId,
  className = "",
}: HierarchyVisualizerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("constitution")
  const [showModal, setShowModal] = useState(false)
  const [showDetailPanel, setShowDetailPanel] = useState(false)
  const [expandedLevels, setExpandedLevels] = useState<Set<number>>(
    new Set([0, 1, 2, 3, 4])
  )

  const selectedNode = governmentHierarchy[selectedNodeId]

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId)
    setShowModal(true)
    setShowDetailPanel(false)
  }

  const handleMoreInfo = () => {
    setShowModal(false)
    setShowDetailPanel(true)
  }

  const toggleLevelExpansion = (level: number) => {
    const newExpanded = new Set(expandedLevels)
    if (newExpanded.has(level)) {
      newExpanded.delete(level)
    } else {
      newExpanded.add(level)
    }
    setExpandedLevels(newExpanded)
  }

  const renderHierarchyTree = (
    nodeId: string,
    depth: number = 0,
    parentX: number = 50
  ) => {
    const node = governmentHierarchy[nodeId]

    if (!node) return null

    const hasChildren = node.childrenIds.length > 0
    const isExpanded = expandedLevels.has(node.level)
    const shouldShowChildren = hasChildren && isExpanded

    return (
      <motion.div
        key={node.id}
        className="flex flex-col items-center"
        variants={hierarchyAnimations.nodeVariants}
        initial="initial"
        animate="animate"
        transition={{ delay: depth * 0.08 }}
      >
        {/* Node */}
        <NodeComponent
          node={node}
          isSelected={selectedNodeId === node.id}
          onSelect={() => handleNodeClick(node.id)}
          hasChildren={hasChildren}
          isExpanded={isExpanded}
          onToggleExpand={() => toggleLevelExpansion(node.level)}
        />

        {/* Children Container */}
        <AnimatePresence mode="wait">
          {shouldShowChildren && node.childrenIds.length > 0 && (
            <motion.div
              variants={hierarchyAnimations.expandVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mt-8 flex flex-col items-center w-full"
            >
              {/* Vertical Line with Animation */}
              <motion.div
                variants={hierarchyAnimations.lineVariants}
                className="w-1 h-8 bg-gradient-to-b from-primary/40 to-primary/20 rounded-full origin-top"
              />

              {/* Children Grid */}
              <div className="flex flex-wrap gap-12 justify-center py-4">
                {node.childrenIds.map((childId, idx) => (
                  <motion.div
                    key={childId}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    {/* Horizontal Connector with Animation */}
                    <motion.div
                      variants={hierarchyAnimations.connectorVariants}
                      className="w-16 h-1 bg-gradient-to-r from-primary/40 to-primary/20 rounded-full origin-left"
                    />
                    {/* Child Node Subtree */}
                    {renderHierarchyTree(childId, depth + 1, 50)}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Main Hierarchy Visualization */}
      <div className="bg-gradient-to-br from-background via-card to-secondary/5 rounded-3xl p-8 md:p-12 border border-border/50 min-h-screen flex flex-col">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Tamil Nadu Government Hierarchy
          </h2>
          <p className="text-muted-foreground text-lg">
            Click on any position to learn more about its role and responsibilities
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 mb-8">
          <p className="text-sm text-foreground/80 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-primary rounded-full" />
            <span>
              Click on any box to see summary • Click "More Info" to see detailed information
            </span>
          </p>
        </div>

        {/* Hierarchy Tree - Scrollable */}
        <div className="flex-1 overflow-x-auto overflow-y-auto rounded-2xl bg-white/40 dark:bg-black/20 p-8 border border-border/30">
          <div className="flex justify-center min-w-max">
            {renderHierarchyTree("constitution")}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-muted-foreground">State Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-muted-foreground">District Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-muted-foreground">Local Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-muted-foreground">Administrative</span>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {showModal && selectedNode && (
          <InfoModal
            node={selectedNode}
            onClose={() => setShowModal(false)}
            onMoreInfo={handleMoreInfo}
          />
        )}
      </AnimatePresence>

      {/* Detail Panel */}
      <AnimatePresence>
        {showDetailPanel && selectedNode && (
          <DetailPanel
            node={selectedNode}
            onClose={() => setShowDetailPanel(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
