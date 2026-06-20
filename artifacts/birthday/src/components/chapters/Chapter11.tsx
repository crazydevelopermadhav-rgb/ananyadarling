import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Chapter11({ onNext, onReset }: { onNext: () => void, onReset: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onReset();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onReset]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-background"
    >
      <div className="flex flex-col items-center gap-6 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="font-mono text-sm tracking-widest uppercase">Loading new memories...</p>
      </div>
    </motion.div>
  );
}
