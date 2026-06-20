import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Typewriter } from "../typewriter";

export default function Chapter10({ onReset }: { onNext: () => void; onReset: () => void }) {
  const [showFinal, setShowFinal] = useState(false);

  const lines = [
    "Anyway...",
    "I hope today was a good day.",
    "I hope you laughed at least once.",
    "And if this website made your birthday even 1% better...",
    "Then the developer responsible for this project considers it a success.",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      transition={{ duration: 2 }}
      className="absolute inset-0 overflow-hidden"
    >
      {/* ── Full-screen background photo ── */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="/media/ananya.jpg"
          alt="Ananya"
          className="w-full h-full object-cover object-top"
        />
      </motion.div>

      {/* ── Gradient overlays for text legibility ── */}
      {/* Top darkening */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
      {/* Bottom strong darkening where text sits */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/85 to-transparent" style={{ backgroundSize: "100% 70%", backgroundPosition: "bottom", backgroundRepeat: "no-repeat" }} />
      {/* Extra solid panel at very bottom for text */}
      <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-[#050608] via-[#050608]/90 to-transparent" />

      {/* ── Content ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6 sm:px-12">
        <div className="max-w-2xl w-full text-center">
          {!showFinal ? (
            <Typewriter
              lines={lines}
              onComplete={() => setTimeout(() => setShowFinal(true), 2000)}
              pauseBetweenLines={2500}
              typingSpeed={60}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="space-y-4"
            >
              <motion.h1
                initial={{ opacity: 0, letterSpacing: "0.3em" }}
                animate={{ opacity: 1, letterSpacing: "0.15em" }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-serif text-primary tracking-[0.15em]"
              >
                HAPPY BIRTHDAY
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 2 }}
                className="text-3xl md:text-5xl font-serif italic text-white/90"
              >
                Ananya
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 2 }}
                className="text-xs font-mono text-white/40 pt-6 max-w-xs mx-auto"
              >
                Please do not expect this level of productivity regularly.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="pt-8"
              >
                <Button
                  variant="ghost"
                  className="font-mono text-white/40 hover:text-white/70 hover:bg-white/5 text-xs tracking-widest"
                  onClick={onReset}
                >
                  Replay The Nonsense ↺
                </Button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
