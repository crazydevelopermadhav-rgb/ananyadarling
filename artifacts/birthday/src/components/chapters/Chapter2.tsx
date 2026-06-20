import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";

export default function Chapter2({ onNext }: { onNext: () => void }) {
  const [showButton, setShowButton] = useState(false);

  const lines = [
    "Happy Birthday.",
    "No, wait.",
    "That sounded too normal.",
    "Happy Birthday to the only person who somehow convinced someone to build an entire website instead of sending a WhatsApp message."
  ];

  return (
    <motion.div 
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%", opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-card"
    >
      <div className="max-w-3xl w-full">
        <Typewriter 
          lines={lines} 
          onComplete={() => setShowButton(true)}
          pauseBetweenLines={1500}
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showButton ? 1 : 0, y: showButton ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16"
        >
          {showButton && (
            <Button 
              variant="default" 
              size="lg"
              className="font-mono text-sm tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={onNext}
            >
              Continue →
            </Button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
