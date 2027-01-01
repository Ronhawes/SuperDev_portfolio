import { motion } from "framer-motion";

const inner = {
  hidden: { y: "110%" },
  show: (delay) => ({
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

/** Slides its content up from behind an invisible edge when it enters view. */
export default function Rise({ children, delay = 0, className = "" }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={`block overflow-hidden ${className}`}
    >
      <motion.span variants={inner} custom={delay} className="block">
        {children}
      </motion.span>
    </motion.span>
  );
}
