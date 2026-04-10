import { useMemo } from "react";

const RainEffect = () => {
  const drops = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 0.8 + Math.random() * 1.2,
      opacity: 0.1 + Math.random() * 0.4,
      height: 15 + Math.random() * 25,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute w-[1px]"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            opacity: drop.opacity,
            background: "linear-gradient(to bottom, transparent, #6677aa)",
            animation: `rain-fall ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default RainEffect;
