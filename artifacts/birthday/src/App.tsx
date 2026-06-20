import React, { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Volume2, VolumeX } from "lucide-react";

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

// Soft ambient piano — royalty-free (Mixkit, free to use)
const MUSIC_URL =
  "https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3";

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
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialise audio once
  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.18;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  // Start music on first user interaction
  const startMusic = useCallback(() => {
    if (hasStarted || !audioRef.current) return;
    setHasStarted(true);
    audioRef.current.play().catch(() => {
      // autoplay blocked — user can toggle manually
    });
  }, [hasStarted]);

  useEffect(() => {
    window.addEventListener("click", startMusic, { once: true });
    window.addEventListener("keydown", startMusic, { once: true });
    window.addEventListener("touchstart", startMusic, { once: true });
    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("keydown", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, [startMusic]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    if (!hasStarted) {
      setHasStarted(true);
      audioRef.current.play().catch(() => {});
    }
    const next = !isMuted;
    setIsMuted(next);
    audioRef.current.muted = next;
  };

  // Fade volume on chapter change for smoothness
  useEffect(() => {
    if (!audioRef.current || isMuted) return;
    const audio = audioRef.current;
    const target = 0.18;
    audio.volume = 0.06;
    const ramp = setInterval(() => {
      if (audio.volume < target - 0.01) {
        audio.volume = Math.min(audio.volume + 0.02, target);
      } else {
        audio.volume = target;
        clearInterval(ramp);
      }
    }, 60);
    return () => clearInterval(ramp);
  }, [currentChapter, isMuted]);

  const nextChapter = useCallback(() => {
    if (currentChapter < CHAPTERS.length - 1)
      setCurrentChapter((p) => p + 1);
  }, [currentChapter]);

  const prevChapter = useCallback(() => {
    if (currentChapter > 0) setCurrentChapter((p) => p - 1);
  }, [currentChapter]);

  const goToChapter = (index: number) => setCurrentChapter(index);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "ArrowRight") nextChapter();
      else if (e.key === "ArrowLeft") prevChapter();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextChapter, prevChapter]);

  // Touch swipe navigation
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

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
        <CurrentComponent
          key={currentChapter}
          onNext={nextChapter}
          onReset={() => goToChapter(0)}
        />
      </AnimatePresence>

      {/* ── Mute / Unmute Button ── */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1.2 }}
        onClick={toggleMute}
        data-testid="button-mute-toggle"
        className="absolute top-4 right-4 z-50 w-9 h-9 rounded-full flex items-center justify-center border border-primary/20 bg-background/60 backdrop-blur-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
        title={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </motion.button>

      {/* ── Chapter Indicator Dots ── */}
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
