import { useMemo } from "react";

const emojis = ["❤️", "💕", "💖", "✨", "⭐", "🌸", "💐", "🩷"];

const FloatingElements = () => {
  const elements = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      size: 12 + Math.random() * 18,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute"
          style={{
            left: `${el.left}%`,
            top: "-30px",
            fontSize: `${el.size}px`,
            animation: `rain-fall ${el.duration}s linear ${el.delay}s infinite`,
          }}
        >
          {el.emoji}
        </div>
      ))}
    </div>
  );
};

export default FloatingElements;
