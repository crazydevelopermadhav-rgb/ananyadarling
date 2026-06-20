import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Chapter4({ onNext }: { onNext: () => void }) {
  const [showButton, setShowButton] = useState(false);

  const facts = [
    { title: "FACT #1", text: "You have survived approximately one month of conversations with me. Achievement unlocked." },
    { title: "FACT #2", text: "You still reply. Scientists are currently investigating." },
    { title: "FACT #3", text: "You haven't blocked me. Unexpected. Appreciated." },
    { title: "FACT #4", text: "You made today's website possible. Simply by existing." },
    { title: "FACT #5", text: "I clearly had too much free time." }
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), facts.length * 800 + 1000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.8 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      initial={{ x: "-100%" }}
      animate={{ x: 0 }}
      exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 0.8 } }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 bg-card text-card-foreground overflow-y-auto"
    >
      <div className="max-w-3xl w-full py-12">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-serif text-primary mb-4"
          >
            What Have We Learned In One Month?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-muted-foreground uppercase tracking-widest text-sm"
          >
            A rigorous scientific analysis
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-4"
        >
          {facts.map((fact, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="bg-background border border-border p-6 rounded-lg shadow-sm flex flex-col sm:flex-row gap-4 sm:items-center relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
              <div className="font-mono font-bold text-primary shrink-0 w-24">
                {fact.title}
              </div>
              <div className="text-lg">
                {fact.text}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: showButton ? 1 : 0 }}
          className="mt-12 text-center"
        >
          <Button 
            size="lg"
            className="font-mono bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={onNext}
            disabled={!showButton}
          >
            Continue →
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
