import { motion } from "framer-motion";

interface ShatterTransitionProps {
  onComplete: () => void;
}

const ShatterTransition = ({ onComplete }: ShatterTransitionProps) => {
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* White flash */}
      <motion.div
        className="absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.6, times: [0, 0.3, 1], ease: "easeInOut" }}
      />

      {/* Radial wipe reveal */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--sad-bg)" }}
        initial={{ clipPath: "circle(150% at 50% 50%)" }}
        animate={{ clipPath: "circle(0% at 50% 50%)" }}
        transition={{ delay: 0.3, duration: 1, ease: [0.4, 0, 0.2, 1] }}
        onAnimationComplete={onComplete}
      />
    </div>
  );
};

export default ShatterTransition;
