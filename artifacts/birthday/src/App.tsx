import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import { useAmbientMusic } from "./hooks/useAmbientMusic";

import Chapter1 from "./components/chapters/Chapter1";
import Chapter2 from "./components/chapters/Chapter2";
import Chapter3 from "./components/chapters/Chapter3";
import Chapter4 from "./components/chapters/Chapter4";
import Chapter5 from "./components/chapters/Chapter5";
import Chapter6 from "./components/chapters/Chapter6";
import Chapter7 from "./components/chapters/Chapter7";
import Chapter8 from "./components/chapters/Chapter8";
import Chapter9 from "./components/chapters/Chapter9";
import Chapter10 from "./components/chapters/Chapter10";
import Chapter11 from "./components/chapters/Chapter11";

const queryClient = new QueryClient();

const CHAPTERS = [
  Chapter1, Chapter2, Chapter3, Chapter4, Chapter5, Chapter6,
  Chapter7, Chapter8, Chapter9, Chapter10, Chapter11,
];

function BirthdayApp() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const { isMuted, toggleMute } = useAmbientMusic();

  const nextChapter = useCallback(() => {
    if (currentChapter < CHAPTERS.length - 1) setCurrentChapter((p) => p + 1);
  }, [currentChapter]);

  const prevChapter = useCallback(() => {
    if (currentChapter > 0) setCurrentChapter((p) => p - 1);
  }, [currentChapter]);

  const goToChapter = (index: number) => setCurrentChapter(index);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "ArrowRight") nextChapter();
      else if (e.key === "ArrowLeft") prevChapter();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextChapter, prevChapter]);

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const dist = touchStart - e.changedTouches[0].clientX;
    if (dist > 50) nextChapter();
    else if (dist < -50) prevChapter();
    setTouchStart(null);
  };

  const CurrentComponent = CHAPTERS[currentChapter];

  return (
    <div
      className="fixed inset-0 w-full h-full bg-background text-foreground overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <CurrentComponent key={currentChapter} onNext={nextChapter} onReset={() => goToChapter(0)} />
      </AnimatePresence>

      {/* Mute toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.2 }}
        onClick={toggleMute}
        data-testid="button-mute-toggle"
        className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full flex items-center justify-center border border-primary/20 bg-background/60 backdrop-blur-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
        title={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </motion.button>

      {/* Chapter dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-50 pointer-events-none">
        {CHAPTERS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === currentChapter
                ? "w-6 bg-primary opacity-80"
                : i < currentChapter
                ? "w-1.5 bg-foreground opacity-30"
                : "w-1.5 bg-foreground opacity-10"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BirthdayApp />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
