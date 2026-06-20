import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

export default function Chapter6({ onNext }: { onNext: () => void }) {
  const [step, setStep] = useState(0); // 0: text1, 1: image+caption, 2: button

  const handleTextComplete = () => {
    setTimeout(() => {
      setStep(1);
      setTimeout(() => {
        setStep(2);
      }, 3000);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      transition={{ duration: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 bg-background overflow-y-auto"
    >
      <div className="max-w-md w-full flex flex-col items-center py-12">
        {step === 0 && (
          <Typewriter 
            lines={["Someone wanted to wish you personally."]} 
            onComplete={handleTextComplete}
          />
        )}

        <motion.div 
          initial={{ opacity: 0, filter: "blur(20px)", scale: 0.9 }}
          animate={{ 
            opacity: step >= 1 ? 1 : 0, 
            filter: step >= 1 ? "blur(0px)" : "blur(20px)",
            scale: step >= 1 ? 1 : 0.9 
          }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full mt-8"
        >
          {step >= 1 && (
            <div className="bg-[#e8e4db] p-4 pb-12 rounded-sm shadow-2xl relative rotate-1">
              {/* REPLACE: swap src with real photo URL */}
              <div className="aspect-[4/5] bg-neutral-800 w-full rounded-sm flex flex-col items-center justify-center shadow-inner overflow-hidden relative">
                {/* Placeholder content */}
                <div className="absolute inset-0 bg-neutral-900 opacity-50"></div>
                <User size={120} className="text-neutral-700 mb-4 z-10" />
                <div className="bg-white/10 px-6 py-3 rounded text-center backdrop-blur-sm z-10 border border-white/20">
                  <p className="font-serif text-2xl text-white">Happy Birthday 🎂</p>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-0 right-0 text-center text-neutral-800 font-serif italic text-lg opacity-80">
                <Typewriter 
                  lines={["I tried to look serious.", "I failed."]} 
                  typingSpeed={40}
                  pauseBetweenLines={800}
                />
              </div>
            </div>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 2 ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="mt-16"
        >
          <Button 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary/20 font-mono tracking-widest uppercase"
            onClick={onNext}
            disabled={step < 2}
          >
            Continue →
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
