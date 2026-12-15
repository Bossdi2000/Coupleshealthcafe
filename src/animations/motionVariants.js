export const EASE_LUXURY = [0.22, 1, 0.36, 1];

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_LUXURY },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: EASE_LUXURY },
  },
};

export const heroTextVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: custom * 0.1,
      ease: EASE_LUXURY,
    },
  }),
};

export const heroImageVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: 0.18,
      ease: EASE_LUXURY,
    },
  },
};

export const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_LUXURY,
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_LUXURY,
    },
  },
};

export const floatSlow = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const floatGentle = {
  animate: {
    y: [0, 8, 0],
    transition: {
      duration: 6.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const buttonMotion = {
  whileHover: { scale: 1.02, y: -1 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.2, ease: EASE_LUXURY },
};

export const cardHoverMotion = {
  whileHover: { y: -5 },
  transition: { duration: 0.28, ease: EASE_LUXURY },
};

export const drawerVariants = {
  closed: {
    x: '100%',
    transition: { duration: 0.32, ease: EASE_LUXURY },
  },
  open: {
    x: 0,
    transition: { duration: 0.36, ease: EASE_LUXURY },
  },
};

export const accordionVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.28, ease: EASE_LUXURY },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_LUXURY },
  },
};
