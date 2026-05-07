import { useRef, useEffect } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

export default function FadeIn({ children, duration = 0.6 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <div ref={ref}>
      <motion.div
        variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
        initial="hidden"
        animate={controls}
        transition={{ duration }}
      >
        {children}
      </motion.div>
    </div>
  );
}
