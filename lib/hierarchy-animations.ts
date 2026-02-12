// Animation configuration for hierarchy components

export const hierarchyAnimations = {
  nodeVariants: {
    initial: { opacity: 0, scale: 0.8, y: -10 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.8, y: -10 },
  },

  containerVariants: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  },

  modalVariants: {
    initial: { opacity: 0, scale: 0.9, y: 20 },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
      },
    },
    exit: { opacity: 0, scale: 0.9, y: 20 },
  },

  panelVariants: {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
    transition: { type: "spring", damping: 25, stiffness: 300 },
  },

  lineVariants: {
    initial: { scaleY: 0, originY: 0 },
    animate: { scaleY: 1 },
    transition: { duration: 0.5, delay: 0.2 },
  },

  connectorVariants: {
    initial: { scaleX: 0, originX: 0 },
    animate: { scaleX: 1 },
    transition: { duration: 0.4, delay: 0.3 },
  },

  expandVariants: {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
    transition: { duration: 0.3 },
  },

  listItemVariants: {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
  },

  buttonVariants: {
    initial: { scale: 0.95 },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  },

  pulseVariants: {
    animate: {
      boxShadow: [
        "0 0 0 0 rgba(59, 130, 246, 0.4)",
        "0 0 0 10px rgba(59, 130, 246, 0)",
      ],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  },

  glowVariants: {
    animate: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  },

  slideInVariants: {
    initial: { x: -20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { duration: 0.3 },
  },

  fadeInUpVariants: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.4 },
  },
};

export const animationTransitions = {
  smooth: { duration: 0.3, ease: "easeInOut" },
  bouncy: {
    type: "spring",
    damping: 10,
    stiffness: 100,
  },
  snappy: {
    type: "spring",
    damping: 25,
    stiffness: 300,
  },
};
