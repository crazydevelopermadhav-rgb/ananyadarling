import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";

export default function Chapter1({ onNext }: { onNext: () => void }) {
  const [showButton, setShowButton] = useState(false);

  const lines = [
    "Hi.",
    "Before you continue...",
    "I was going to buy you a normal birthday gift.",
    "But then I remembered I have software developer problems."
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="max-w-2xl w-full">
        <Typewriter 
          lines={lines} 
          onComplete={() => setShowButton(true)}
          pauseBetweenLines={1200}
        />
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16"
        >
          {showButton && (
            <Button 
              variant="outline" 
              size="lg"
              className="font-mono text-sm tracking-widest uppercase border-primary/50 text-primary hover:bg-primary/10"
              onClick={onNext}
            >
              Proceed →
            </Button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
