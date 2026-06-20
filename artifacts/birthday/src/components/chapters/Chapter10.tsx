import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Typewriter } from "../typewriter";

export default function Chapter10({ onReset }: { onNext: () => void, onReset: () => void }) {
  const [showFinal, setShowFinal] = useState(false);

  const lines = [
    "Anyway...",
    "I hope today was a good day.",
    "I hope you laughed at least once.",
    "And if this website made your birthday even 1% better...",
    "Then the developer responsible for this project considers it a success."
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      transition={{ duration: 2 }}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-12 bg-[#050608]"
    >
      <div className="max-w-3xl w-full text-center">
        {!showFinal ? (
          <Typewriter 
            lines={lines} 
            onComplete={() => setTimeout(() => setShowFinal(true), 2000)}
            pauseBetweenLines={2500}
            typingSpeed={60}
          />
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-serif text-primary tracking-wide">
              HAPPY BIRTHDAY
            </h1>
            
            {/* EDIT: Replace with her name */}
            <h2 className="text-3xl md:text-4xl font-serif italic text-foreground/80">
              [Name]
            </h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 2 }}
              className="text-xs md:text-sm font-mono text-muted-foreground mt-24 max-w-md mx-auto"
            >
              Please do not expect this level of productivity regularly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4, duration: 1 }}
              className="pt-16"
            >
              <Button 
                variant="ghost" 
                className="font-mono text-muted-foreground hover:text-foreground hover:bg-white/5"
                onClick={onReset}
              >
                Replay The Nonsense ↺
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
