import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";
import { Smile } from "lucide-react";

export default function Chapter7({ onNext }: { onNext: () => void }) {
  const [showGallery, setShowGallery] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleTextComplete = () => {
    setTimeout(() => {
      setShowGallery(true);
      setTimeout(() => setShowButton(true), 3000);
    }, 1500);
  };

  const cards = [1, 2, 3, 4];

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%", opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-start p-4 sm:p-8 bg-[#0c0f14] overflow-y-auto"
    >
      <div className="max-w-5xl w-full pt-16 sm:pt-24 pb-12 flex flex-col items-center">
        {!showGallery ? (
          <div className="text-center w-full max-w-xl flex items-center justify-center min-h-[40vh]">
            <Typewriter 
              lines={[
                "A birthday wish from me was expected.",
                "But I thought your birthday should create a few more smiles too."
              ]} 
              onComplete={handleTextComplete}
              pauseBetweenLines={2000}
            />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full text-center"
          >
            <h2 className="text-3xl font-serif mb-12 text-primary">Little Smiles</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cards.map((i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="bg-card border border-primary/20 p-2 rounded shadow-[0_0_15px_rgba(212,168,83,0.1)] group relative overflow-hidden"
                >
                  {/* REPLACE: add real photo URLs or video URLs here */}
                  <div className="aspect-[3/4] bg-muted flex items-center justify-center rounded-sm overflow-hidden">
                    <Smile size={48} className="text-muted-foreground/30 group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="py-4 font-mono text-sm tracking-widest text-muted-foreground">
                    WISH #{i}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-12 text-muted-foreground font-serif italic">
              Photos & videos of children's birthday wishes for you
            </p>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: showButton ? 1 : 0 }}
              className="mt-16"
            >
              <Button 
                variant="outline"
                className="font-mono text-primary border-primary/50 hover:bg-primary/10 tracking-widest uppercase"
                onClick={onNext}
                disabled={!showButton}
              >
                Continue →
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
