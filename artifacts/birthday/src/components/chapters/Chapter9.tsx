import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Chapter9({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [errorAnim, setErrorAnim] = useState(0);

  const handleSelect = (choice: string) => {
    if (choice === "C") {
      setSelected(choice);
    } else {
      setErrorAnim(prev => prev + 1);
    }
  };

  const isCorrect = selected === "C";

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.2, opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden"
    >
      {/* Fake particles if correct */}
      {isCorrect && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0 opacity-20">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: 0, y: 0, 
                opacity: 1,
                rotate: Math.random() * 360
              }}
              animate={{ 
                x: (Math.random() - 0.5) * window.innerWidth * 1.5, 
                y: (Math.random() - 0.5) * window.innerHeight * 1.5,
                opacity: 0,
                rotate: Math.random() * 720
              }}
              transition={{ duration: 2 + Math.random() * 2, ease: "easeOut" }}
              className="absolute font-mono text-primary text-xl font-bold"
            >
              {["C", "yes", "correct", "obviously"][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}
        </div>
      )}

      <div className="max-w-2xl w-full z-10 text-center">
        <AnimatePresence mode="wait">
          {!isCorrect ? (
            <motion.div 
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -50, filter: "blur(10px)" }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-3xl md:text-5xl font-serif mb-4">Who spent hours making this?</h2>
                <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">Think carefully.</p>
              </div>

              <div className="flex flex-col gap-4 max-w-md mx-auto">
                <motion.div animate={errorAnim > 0 ? { x: [-5, 5, -5, 5, 0] } : {}} transition={{ duration: 0.3 }}>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto py-4 px-6 text-left border-border hover:bg-white/5 whitespace-normal"
                    onClick={() => handleSelect("A")}
                  >
                    <span className="font-mono text-primary mr-4 opacity-50">A)</span>
                    <span className="text-lg">A professional agency</span>
                  </Button>
                </motion.div>

                <motion.div animate={errorAnim > 0 ? { x: [-5, 5, -5, 5, 0] } : {}} transition={{ duration: 0.3, delay: 0.05 }}>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto py-4 px-6 text-left border-border hover:bg-white/5 whitespace-normal"
                    onClick={() => handleSelect("B")}
                  >
                    <span className="font-mono text-primary mr-4 opacity-50">B)</span>
                    <span className="text-lg">A team of developers</span>
                  </Button>
                </motion.div>

                <Button 
                  variant="outline" 
                  className="w-full justify-start h-auto py-4 px-6 text-left border-border hover:border-primary hover:bg-primary/5 whitespace-normal transition-colors"
                  onClick={() => handleSelect("C")}
                >
                  <span className="font-mono text-primary mr-4">C)</span>
                  <span className="text-lg">Someone with questionable time management skills</span>
                </Button>
              </div>

              {errorAnim > 0 && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-destructive font-mono text-sm italic"
                >
                  Incorrect. Try again.
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="answer"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
              className="py-20 space-y-8"
            >
              <h2 className="text-6xl md:text-8xl font-serif text-primary">CORRECT.</h2>
              <p className="text-2xl font-serif italic text-muted-foreground">Obviously.</p>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="pt-12"
              >
                <Button 
                  size="lg"
                  className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase"
                  onClick={onNext}
                >
                  Continue →
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
