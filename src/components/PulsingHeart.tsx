import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  angle: number;
  distance: number;
}

const PulsingHeart = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [visible, setVisible] = useState(true);

  const explode = useCallback(() => {
    if (!visible) return;
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: Date.now() + i,
      angle: (i / 50) * 360 + Math.random() * 20,
      distance: 80 + Math.random() * 150,
    }));
    setVisible(false);
    setParticles(newParticles);

    setTimeout(() => {
      setParticles([]);
      setVisible(true);
    }, 1200);
  }, [visible]);

  return (
    <div className="relative flex items-center justify-center my-8" style={{ width: 140, height: 140 }}>
      {/* Explosion particles */}
      <AnimatePresence>
        {particles.map((p) => {
          const rad = (p.angle * Math.PI) / 180;
          return (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(rad) * p.distance,
                y: Math.sin(rad) * p.distance,
                opacity: 0,
                scale: 0.3,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute text-lg"
              style={{ left: "50%", top: "50%", marginLeft: -10, marginTop: -10 }}
            >
              💖
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Main heart - SVG gradient heart */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            onClick={explode}
            className="cursor-pointer select-none absolute inset-0 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-24 h-24 md:w-32 md:h-32"
              style={{ animation: "heartbeat 1.2s ease-in-out infinite", filter: "drop-shadow(0 0 12px rgba(255,80,120,0.5))" }}
            >
              <defs>
                <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff4d6d" />
                  <stop offset="100%" stopColor="#c9184a" />
                </linearGradient>
              </defs>
              <path
                d="M50 88 C25 65, 5 50, 5 30 C5 15, 18 5, 30 5 C38 5, 45 10, 50 18 C55 10, 62 5, 70 5 C82 5, 95 15, 95 30 C95 50, 75 65, 50 88Z"
                fill="url(#heartGrad)"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PulsingHeart;
