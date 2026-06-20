import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Chapter5({ onNext }: { onNext: () => void }) {
  const [noClicks, setNoClicks] = useState(0);

  const getNoText = () => {
    if (noClicks === 0) return "NO";
    if (noClicks === 1) return "Interesting choice.";
    if (noClicks === 2) return "Let's pretend that didn't happen.";
    return "";
  };

  const handleNoClick = () => {
    setNoClicks(prev => prev + 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, filter: "blur(20px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(20px)", transition: { duration: 1 } }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="max-w-md w-full space-y-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-serif mb-4">Would you like to continue?</h2>
          <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">(Choose carefully.)</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center h-32">
          <Button 
            size="lg" 
            className="w-full sm:w-auto min-w-32 bg-primary text-primary-foreground hover:bg-primary/90 font-mono"
            onClick={onNext}
          >
            YES
          </Button>

          {noClicks < 3 ? (
            <motion.div
              animate={noClicks > 0 ? { x: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="w-full sm:w-auto"
            >
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto min-w-32 font-mono text-muted-foreground border-border hover:bg-white/5"
                onClick={handleNoClick}
              >
                {getNoText()}
              </Button>
            </motion.div>
          ) : (
            <motion.p 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-xs text-muted-foreground font-mono italic w-full sm:w-auto"
            >
              Democracy has been temporarily suspended.
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
