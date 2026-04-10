import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import RainEffect from "./RainEffect";
import CandleFlame from "./CandleFlame";

interface SadPageProps {
  onReveal: () => void;
}

const SadPage = ({ onReveal }: SadPageProps) => {
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setShaking(true);
    setTimeout(() => {
      onReveal();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--sad-bg)" }}
    >
      <RainEffect />

      {/* Fog */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(60,30,80,0.4) 0%, transparent 70%)",
          animation: "fog-pulse 6s ease-in-out infinite",
          filter: "blur(60px)",
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative z-10 max-w-md w-[90vw] p-8 rounded-2xl border flex flex-col items-center gap-6"
        style={{
          backgroundColor: "var(--sad-card)",
          borderColor: "var(--sad-divider)",
        }}
      >
        <CandleFlame />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-3xl md:text-4xl font-bold text-center"
          style={{ fontFamily: "var(--font-serif)", color: "var(--sad-heading)" }}
        >
          Judi, Nour...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.5 }}
          className="text-center leading-relaxed text-sm md:text-base"
          style={{ fontFamily: "var(--font-serif)", color: "var(--sad-body)" }}
        >
          I hope you both know how much you mean to me...
          but I've been thinking a lot lately, and I'm not sure
          I feel the same way anymore. There's something I really
          need you both to know.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="w-full h-[1px]"
          style={{ backgroundColor: "var(--sad-divider)" }}
        />

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.5 }}
          onClick={handleClick}
          whileHover={{ opacity: 0.5 }}
          className="px-8 py-3 rounded-full border text-sm md:text-base cursor-pointer transition-opacity"
          style={{
            backgroundColor: "var(--sad-btn-bg)",
            borderColor: "var(--sad-btn-border)",
            color: "var(--sad-btn-text)",
            fontFamily: "var(--font-serif)",
            animation: shaking ? "nervous-shake 0.4s ease-in-out" : "none",
          }}
        >
          Get the bad news 💔
        </motion.button>
      </motion.div>
    </div>
  );
};

export default SadPage;
