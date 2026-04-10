const CandleFlame = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Flame */}
      <div
        className="w-3 h-5 rounded-full"
        style={{
          background: "radial-gradient(ellipse at bottom, #ff9933 0%, #ff6600 40%, #ff3300 70%, transparent 100%)",
          animation: "flicker 0.8s ease-in-out infinite",
          filter: "blur(0.5px)",
          boxShadow: "0 0 8px 3px rgba(255,150,50,0.4), 0 0 20px 6px rgba(255,100,0,0.15)",
        }}
      />
      {/* Wick */}
      <div className="w-[2px] h-2 bg-gray-600 rounded-b-full" />
      {/* Candle body */}
      <div
        className="w-6 h-8 rounded-b-md"
        style={{ background: "linear-gradient(to bottom, #e8d5b7, #d4c4a0)" }}
      />
    </div>
  );
};

export default CandleFlame;
