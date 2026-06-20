import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Chapter3({ onNext }: { onNext: () => void }) {
  const [showStamp, setShowStamp] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowStamp(true), 2500);
    const timer2 = setTimeout(() => setShowButton(true), 4000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <motion.div 
      initial={{ scale: 1.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 bg-background"
    >
      <div className="max-w-2xl w-full bg-[#e8e4db] text-black p-8 sm:p-12 shadow-2xl relative overflow-hidden font-mono text-sm sm:text-base rotate-[-1deg]">
        <div className="absolute top-4 right-4 text-xs font-bold tracking-widest opacity-50">
          PG-13
        </div>
        
        <div className="border-b-2 border-black pb-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tighter mb-2">CLASSIFIED DOCUMENT</h2>
          <p className="font-bold">CASE FILE #001</p>
          <p>BIRTHDAY GIRL INVESTIGATION REPORT</p>
          <p className="mt-2">Status: <span className="bg-black text-white px-2 py-0.5">UNDER OBSERVATION</span></p>
        </div>

        <div className="mb-6">
          <p className="font-bold mb-2">Charges:</p>
          <ul className="list-square pl-5 space-y-2">
            <li>Being suspiciously nice</li>
            <li>Causing unnecessary smiling</li>
            <li>Receiving too many birthday wishes today</li>
            <li>Existing</li>
          </ul>
        </div>

        <div className="border-t-2 border-black pt-4 mb-16">
          <p className="font-bold">Verdict: Further investigation required.</p>
        </div>

        <div className="flex justify-between items-end border-t border-black pt-2 text-xs">
          <p>Signature: <span className="bg-black text-black px-4">REDACTED</span></p>
          <p>Date: {new Date().toLocaleDateString()}</p>
        </div>

        {/* STAMP */}
        <AnimateStamp show={showStamp} />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showButton ? 1 : 0 }}
        className="mt-8 z-10"
      >
        <Button 
          variant="outline" 
          className="border-primary text-primary hover:bg-primary/20 font-mono"
          onClick={onNext}
          disabled={!showButton}
        >
          Continue →
        </Button>
      </motion.div>
    </motion.div>
  );
}

function AnimateStamp({ show }: { show: boolean }) {
  if (!show) return null;
  
  return (
    <motion.div
      initial={{ scale: 3, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: -15 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    >
      <div className="border-4 border-destructive text-destructive px-6 py-3 font-black text-2xl sm:text-4xl tracking-widest uppercase inline-block whitespace-nowrap bg-[#e8e4db]/80 backdrop-blur-sm shadow-sm" style={{ textShadow: "1px 1px 0px rgba(255,255,255,0.5)"}}>
        HIGHLY DANGEROUS<br/>
        <span className="text-sm tracking-normal">(in a good way)</span>
      </div>
    </motion.div>
  );
}
