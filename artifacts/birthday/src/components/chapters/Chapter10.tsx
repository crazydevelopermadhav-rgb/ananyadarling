import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Typewriter } from "../typewriter";

// The chapter itself bounces in like it was thrown
const pageVariants = {
  initial: { scale: 3, rotate: 720, opacity: 0, y: "-100%" },
  animate: {
    scale: 1, rotate: 0, opacity: 1, y: 0,
    transition: { type: "spring", stiffness: 80, damping: 12, duration: 1.2 },
  },
  exit: { scale: 0, rotate: -360, opacity: 0, transition: { duration: 0.6 } },
};

// Photo entrance: drops from top, bounces, wobbles, settles
const photoVariants = {
  initial: { y: "-120vh", rotate: -25, scale: 1.3, opacity: 0 },
  animate: {
    y: 0, rotate: ["-25deg", "15deg", "-10deg", "6deg", "-3deg", "1deg", "0deg"],
    scale: [1.3, 0.9, 1.05, 0.97, 1.02, 1],
    opacity: 1,
    transition: { type: "spring", stiffness: 120, damping: 10, duration: 1.4, delay: 0.3 },
  },
};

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
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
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

        {/* Phase 2 — fake drumroll buildup */}
        <AnimatePresence>
          {phase === "drumroll" && (
            <motion.div
              key="drumroll"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onAnimationComplete={() => setTimeout(() => setPhase("photo"), 1800)}
              className="flex flex-col items-center gap-4"
            >
              <motion.p
                animate={{ scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="font-mono text-primary text-lg tracking-widest uppercase"
              >
                * DRUMROLL *
              </motion.p>
              <p className="text-muted-foreground font-serif italic text-sm">
                Something important is about to arrive.
              </p>
              <p className="text-muted-foreground/50 font-mono text-xs">
                (Hold on.)
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 3 — photo crashes in */}
        <AnimatePresence>
          {(phase === "photo" || phase === "final") && (
            <motion.div
              key="photo-block"
              className="flex flex-col items-center gap-8 w-full"
            >
              {/* The photo — drops + bounces + wobbles */}
              <motion.div
                variants={photoVariants}
                initial="initial"
                animate="animate"
                onAnimationComplete={() => setTimeout(() => setPhase("final"), 600)}
                className="relative"
                style={{ transformOrigin: "center bottom" }}
              >
                {/* Polaroid frame */}
                <div className="bg-white p-3 pb-10 shadow-2xl"
                     style={{ transform: "rotate(-2deg)" }}>
                  <div className="w-56 h-64 sm:w-72 sm:h-80 overflow-hidden">
                    <img
                      src="/media/ananya.jpg"
                      alt="Ananya"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="absolute bottom-3 left-0 right-0 text-center font-serif italic text-neutral-600 text-sm">
                    the star of today
                  </p>
                </div>

                {/* "THUD" label that appears on impact */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1.4, 1] }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute -top-8 -right-8 bg-primary text-background font-mono font-bold text-xs px-2 py-1 rounded rotate-12"
                >
                  THUD
                </motion.div>
              </motion.div>

              {/* Phase 4 — final message */}
              <AnimatePresence>
                {phase === "final" && (
                  <motion.div
                    key="final-text"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col items-center gap-3"
                  >
                    <motion.h1
                      initial={{ letterSpacing: "0.4em", opacity: 0 }}
                      animate={{ letterSpacing: "0.12em", opacity: 1 }}
                      transition={{ duration: 2 }}
                      className="text-4xl md:text-6xl font-serif text-primary tracking-[0.12em]"
                    >
                      HAPPY BIRTHDAY
                    </motion.h1>

                    <motion.h2
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9, duration: 1.5 }}
                      className="text-3xl md:text-4xl font-serif italic text-white/90"
                    >
                      Ananya
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.5, duration: 1.5 }}
                      className="text-xs font-mono text-white/35 pt-4 max-w-xs mx-auto"
                    >
                      Please do not expect this level of productivity regularly.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 4, duration: 1 }}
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
