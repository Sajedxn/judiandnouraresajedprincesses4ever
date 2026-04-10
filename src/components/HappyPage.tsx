import { motion } from "framer-motion";
import FloatingElements from "./FloatingElements";
import ConfettiEffect from "./ConfettiEffect";
import LoveBubbles from "./LoveBubbles";
import PulsingHeart from "./PulsingHeart";

const HappyPage = () => {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ animation: "gradient-cycle 8s ease-in-out infinite" }}
    >
      <FloatingElements />
      <ConfettiEffect />
      <LoveBubbles />

      <div className="relative z-20 flex flex-col items-center gap-6 max-w-2xl w-full">
        {/* Title */}
        <motion.h1
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-center"
          style={{
            fontFamily: "var(--font-playful)",
            textShadow: "0 0 20px rgba(255,182,193,0.6)",
            animation: "rainbow-shimmer 3s linear infinite",
          }}
        >
          JUST KIDDING!! 🎉💖
        </motion.h1>

        {/* Love message */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center text-lg md:text-xl leading-relaxed"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ffffff",
            textShadow: "0 1px 4px rgba(0,0,0,0.15)",
          }}
        >
          Judi & Nour, you are my absolute little princesses 👑
          <br />
          and I love you both SO FRICKING MUCH it's actually insane.
          <br /><br />
          There is not a single day that goes by where I don't think
          about how lucky I am to have you both in my life. 💕
        </motion.p>

        {/* Heart */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        >
          <PulsingHeart />
        </motion.div>

        {/* Bottom signature */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.5 }}
          className="text-center italic text-base md:text-lg mt-8 px-4"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ffffff",
            animation: "glow-pulse 3s ease-in-out infinite",
          }}
        >
          No matter what life brings, I will always love you both
          more than words could ever say. 🌸 — Sajed 💖
        </motion.p>
      </div>
    </div>
  );
};

export default HappyPage;
