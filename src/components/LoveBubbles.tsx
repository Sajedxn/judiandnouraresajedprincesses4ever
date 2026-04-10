import { useState, useEffect, useCallback, useRef } from "react";

// Weighted pool — love messages appear ~3x more often
const messages = [
  "I love you Judi 💖",
  "I love you Judi 💖",
  "I love you Judi 💖",
  "I love you Nour 💕",
  "I love you Nour 💕",
  "I love you Nour 💕",
  "Sajed's little princesses 👑",
  "Forever and always 🌸",
  "You mean everything to me 💞",
  "My favorite people alive 🥰",
  "Never forget how loved you are ✨",
  "My whole heart 💗",
  "Always and forever 🌺",
  "You are my everything 💓",
];

// Grid-based placement to prevent overlaps
const COLS = 5;
const ROWS = 4;
const CELL_W = 100 / COLS;
const CELL_H = 100 / ROWS;

interface Bubble {
  id: number;
  message: string;
  left: number;
  top: number;
  duration: number;
  cell: number;
}

const LoveBubbles = () => {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const usedCells = useRef(new Set<number>());

  const addBubble = useCallback(() => {
    // Find free cells
    const totalCells = COLS * ROWS;
    const free: number[] = [];
    for (let i = 0; i < totalCells; i++) {
      if (!usedCells.current.has(i)) free.push(i);
    }
    if (free.length === 0) return;

    const cell = free[Math.floor(Math.random() * free.length)];
    usedCells.current.add(cell);

    const col = cell % COLS;
    const row = Math.floor(cell / COLS);
    const msg = messages[Math.floor(Math.random() * messages.length)];

    const b: Bubble = {
      id: Date.now() + Math.random(),
      message: msg,
      left: col * CELL_W + Math.random() * (CELL_W * 0.5),
      top: row * CELL_H + Math.random() * (CELL_H * 0.4) + 2,
      duration: 2.5 + Math.random() * 1.5,
      cell,
    };

    setBubbles((prev) => [...prev.slice(-24), b]);

    setTimeout(() => {
      usedCells.current.delete(cell);
    }, b.duration * 1000);
  }, []);

  useEffect(() => {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => addBubble(), i * 400);
    }
    const interval = setInterval(addBubble, 700);
    return () => clearInterval(interval);
  }, [addBubble]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {bubbles.map((bubble) => {
        const isSpecial = bubble.message.startsWith("I love you");
        return (
          <div
            key={bubble.id}
            className="absolute rounded-full whitespace-nowrap"
            style={{
              left: `${bubble.left}%`,
              top: `${bubble.top}%`,
              padding: isSpecial ? "10px 24px" : "8px 18px",
              fontSize: isSpecial ? "18px" : "15px",
              fontWeight: isSpecial ? 700 : 400,
              backgroundColor: isSpecial ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.2)",
              color: isSpecial ? "#c2185b" : "#d6336c",
              fontFamily: "var(--font-serif)",
              backdropFilter: "blur(4px)",
              boxShadow: isSpecial ? "0 0 16px rgba(214,51,108,0.3)" : "none",
              animation: `bubble-pop ${bubble.duration}s ease-in-out forwards`,
            }}
          >
            {bubble.message}
          </div>
        );
      })}
    </div>
  );
};

export default LoveBubbles;
