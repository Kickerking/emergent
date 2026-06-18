// Shared Framer Motion variants and easing for cinematic, restrained motion.
export const easeLux = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeLux },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: easeLux } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: easeLux } },
};

export const stagger = (delayChildren = 0.05, staggerChildren = 0.12) => ({
  hidden: {},
  visible: {
    transition: { delayChildren, staggerChildren },
  },
});

export const lineReveal = {
  hidden: { width: 0 },
  visible: { width: "100%", transition: { duration: 1.1, ease: easeLux } },
};

export const viewportOnce = { once: true, amount: 0.25 };
