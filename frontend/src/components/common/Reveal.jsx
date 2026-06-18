import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Scroll-reveal wrapper. Animation is automatically disabled when the user
 * prefers reduced motion.
 */
export const Reveal = ({ children, delay = 0, y = 28, as = "div", className = "", ...rest }) => {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay } },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export { fadeUp };
export default Reveal;
