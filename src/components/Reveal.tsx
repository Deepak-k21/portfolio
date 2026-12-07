import { motion } from "motion/react";
import { PropsWithChildren } from "react";

/** Fades and lifts its children in the first time they scroll into view. */
const Reveal = ({ children, delay = 0, y = 28, className }: PropsWithChildren<{ delay?: number; y?: number; className?: string }>) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export default Reveal;
