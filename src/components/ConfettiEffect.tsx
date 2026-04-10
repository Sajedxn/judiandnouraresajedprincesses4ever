import { useState, useEffect, useCallback, useMemo } from "react";

const COLORS = ["#ffb6c1", "#ff85a1", "#ffd700", "#ffffff", "#d4aaff", "#ffd5b8"];

interface Piece {
  id: number;
  left: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
  shape: "circle" | "rect" | "star";
  rotation: number;
}

const ConfettiEffect = () => {
  const [bursts, setBursts] = useState<Piece[][]>([]);

  const createBurst = useCallback((count: number) => {
    const pieces: Piece[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      left: 20 + Math.random() * 60,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
      size: 6 + Math.random() * 8,
      shape: (["circle", "rect", "star"] as const)[Math.floor(Math.random() * 3)],
      rotation: Math.random() * 360,
    }));
    return pieces;
  }, []);

  useEffect(() => {
    // Initial big burst
    setBursts([createBurst(120)]);

    const interval = setInterval(() => {
      setBursts((prev) => [...prev.slice(-2), createBurst(60)]);
    }, 6000);

    return () => clearInterval(interval);
  }, [createBurst]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {bursts.flat().map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.shape === "rect" ? piece.size * 1.5 : piece.size,
            backgroundColor: piece.color,
            borderRadius: piece.shape === "circle" ? "50%" : piece.shape === "star" ? "2px" : "1px",
            transform: `rotate(${piece.rotation}deg)`,
            animation: `confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
};

export default ConfettiEffect;
