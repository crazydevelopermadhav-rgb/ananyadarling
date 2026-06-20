import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// EDIT: Customize these observations before sharing
const OBSERVATIONS = [
  "You somehow make conversations longer than planned.",
  "You have very strong opinions about random things.",
  "You always find something unexpected to talk about.",
  "You are probably smiling while reading at least one of these.",
  "You definitely tried clicking the NO button."
];

export default function Chapter8({ onNext }: { onNext: () => void }) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), OBSERVATIONS.length * 1200 + 1000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 1.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-12 bg-background overflow-y-auto"
    >
      <div className="max-w-2xl w-full py-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Things I've Noticed</h2>
          <p className="text-muted-foreground font-mono text-sm tracking-widest uppercase">
            Observations. Not compliments. There's a difference.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {OBSERVATIONS.map((obs, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="flex gap-6 items-start"
            >
              <span className="font-mono text-primary text-xl font-bold opacity-50">
                0{i + 1}
              </span>
              <p className="text-xl md:text-2xl font-serif text-foreground/90">
                {obs}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          className="mt-20 flex justify-center"
        >
          <Button 
            className="font-mono bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase"
            onClick={onNext}
            disabled={!showButton}
            size="lg"
          >
            Continue →
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
