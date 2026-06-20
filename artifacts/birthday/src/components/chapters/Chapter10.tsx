import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Typewriter } from "../typewriter";

const lines = [
  "Anyway...",
  "I hope today was a good day.",
  "I hope you laughed at least once.",
  "And if this website made your birthday even 1% better...",
  "Then the developer responsible for this project considers it a success.",
];

export default function Chapter10({ onReset }: { onNext: () => void; onReset: () => void }) {
  const [phase, setPhase] = useState<"text" | "drumroll" | "photo" | "final">("text");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-12 bg-[#050608] overflow-hidden"
    >
      <div className="max-w-2xl w-full text-center flex flex-col items-center gap-6">

        {/* Phase 1 — the serious text */}
        {phase === "text" && (
          <Typewriter
            lines={lines}
            onComplete={() => setTimeout(() => setPhase("drumroll"), 1800)}
            pauseBetweenLines={2200}
            typingSpeed={55}
          />
        )}

        {/* Phase 2 — drumroll */}
        <AnimatePresence>
          {phase === "drumroll" && (
            <motion.div
              key="drumroll"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              onAnimationComplete={() => setTimeout(() => setPhase("photo"), 2000)}
              className="flex flex-col items-center gap-4"
            >
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
                className="font-mono text-primary text-base tracking-widest uppercase"
              >
                * drumroll *
              </motion.p>
              <p className="text-muted-foreground font-serif italic text-sm">
                Something important is about to arrive.
              </p>
              <p className="text-muted-foreground/40 font-mono text-xs">(Hold on.)</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 3 & 4 — photo drops in, then final message */}
        <AnimatePresence>
          {(phase === "photo" || phase === "final") && (
            <motion.div
              key="photo-block"
              className="flex flex-col items-center gap-10 w-full"
            >
              {/* Photo — smooth drop from top, gentle settle */}
              <motion.div
                initial={{ y: -500, opacity: 0, rotate: -8 }}
                animate={{ y: 0, opacity: 1, rotate: -2 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                onAnimationComplete={() => setTimeout(() => setPhase("final"), 400)}
              >
                {/* Polaroid frame — tilted slightly */}
                <div className="bg-white p-3 pb-12 shadow-2xl relative" style={{ transform: "rotate(-2deg)" }}>
                  {/* Image rotated -90deg (left once) inside a square crop window */}
                  <div
                    className="overflow-hidden"
                    style={{ width: 220, height: 220 }}
                  >
                    <img
                      src="/media/ananya.jpg"
                      alt="Ananya"
                      style={{
                        width: 220,
                        height: 220,
                        objectFit: "cover",
                        objectPosition: "center",
                        transform: "rotate(-90deg)",
                        display: "block",
                      }}
                    />
                  </div>
                  <p className="absolute bottom-3 left-0 right-0 text-center font-serif italic text-neutral-500 text-sm">
                    the star of today
                  </p>
                </div>
              </motion.div>

              {/* Final message — fades in after photo lands */}
              <AnimatePresence>
                {phase === "final" && (
                  <motion.div
                    key="final-text"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col items-center gap-3"
                  >
                    <motion.h1
                      initial={{ opacity: 0, letterSpacing: "0.4em" }}
                      animate={{ opacity: 1, letterSpacing: "0.12em" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="text-4xl md:text-6xl font-serif text-primary"
                    >
                      HAPPY BIRTHDAY
                    </motion.h1>

                    <motion.h2
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
                      className="text-3xl md:text-4xl font-serif italic text-white/90"
                    >
                      Ananya
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.2, duration: 1.5 }}
                      className="text-xs font-mono text-white/35 pt-4 max-w-xs mx-auto"
                    >
                      Please do not expect this level of productivity regularly.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 3.8, duration: 1 }}
                      className="pt-4"
                    >
                      <Button
                        variant="ghost"
                        className="font-mono text-white/35 hover:text-white/60 hover:bg-white/5 text-xs tracking-widest"
                        onClick={onReset}
                      >
                        Replay The Nonsense ↺
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
