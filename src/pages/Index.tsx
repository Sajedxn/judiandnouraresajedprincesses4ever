import { useState } from "react";
import SadPage from "@/components/SadPage";
import HappyPage from "@/components/HappyPage";
import ShatterTransition from "@/components/ShatterTransition";

type Phase = "sad" | "transition" | "happy";

const Index = () => {
  const [phase, setPhase] = useState<Phase>("sad");

  const handleReveal = () => setPhase("transition");
  const handleTransitionComplete = () => setPhase("happy");

  return (
    <>
      {phase === "sad" && <SadPage onReveal={handleReveal} />}
      {phase === "transition" && (
        <>
          <HappyPage />
          <ShatterTransition onComplete={handleTransitionComplete} />
        </>
      )}
      {phase === "happy" && <HappyPage />}
    </>
  );
};

export default Index;
