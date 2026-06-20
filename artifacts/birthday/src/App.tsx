import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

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
  Chapter1,
  Chapter2,
  Chapter3,
  Chapter4,
  Chapter5,
  Chapter6,
  Chapter7,
  Chapter8,
  Chapter9,
  Chapter10,
  Chapter11,
];

function BirthdayApp() {
  const [currentChapter, setCurrentChapter] = useState(0);

  const nextChapter = () => {
    if (currentChapter < CHAPTERS.length - 1) {
      setCurrentChapter((prev) => prev + 1);
    }
  };

  const prevChapter = () => {
    if (currentChapter > 0) {
      setCurrentChapter((prev) => prev - 1);
    }
  };

  const goToChapter = (index: number) => {
    setCurrentChapter(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "ArrowRight") {
        nextChapter();
      } else if (e.key === "ArrowLeft") {
        prevChapter();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentChapter]);

  // Touch navigation (swipe)
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextChapter();
    } else if (isRightSwipe) {
      prevChapter();
    }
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
      
      {/* Chapter Indicator Dots */}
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
