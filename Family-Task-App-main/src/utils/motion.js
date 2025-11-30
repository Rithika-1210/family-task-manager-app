export const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { type: 'spring', stiffness: 120, damping: 18, mass: 0.6 }
}

export const staggerContainer = (stagger = 0.06, delayChildren = 0.02) => ({
  initial: {},
  animate: { transition: { staggerChildren: stagger, delayChildren } },
})

export const subtleHover = {
  whileHover: { y: -4 },
  transition: { type: 'spring', stiffness: 200, damping: 14 }
}
