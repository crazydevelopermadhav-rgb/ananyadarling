import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterProps {
  lines: string[];
  onComplete?: () => void;
  typingSpeed?: number;
  pauseBetweenLines?: number;
  className?: string;
}

export function Typewriter({ 
  lines, 
  onComplete, 
  typingSpeed = 50, 
  pauseBetweenLines = 1000,
  className = "" 
}: TypewriterProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsTyping(false);
      if (onComplete) onComplete();
      return;
    }

    const currentFullText = lines[currentLineIndex];
    let charIndex = 0;
    
    setIsTyping(true);
    setCurrentText("");

    const typingInterval = setInterval(() => {
      if (charIndex <= currentFullText.length) {
        setCurrentText(currentFullText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
        
        setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
        }, pauseBetweenLines);
      }
    }, typingSpeed);

    return () => clearInterval(typingInterval);
  }, [currentLineIndex, lines, typingSpeed, pauseBetweenLines, onComplete]);

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {lines.slice(0, currentLineIndex).map((line, i) => (
        <motion.p 
          key={i} 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-xl md:text-2xl font-serif"
        >
          {line}
        </motion.p>
      ))}
      
      {currentLineIndex < lines.length && (
        <p className="text-xl md:text-2xl font-serif">
          {currentText}
          <motion.span 
            animate={{ opacity: [1, 0] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-6 bg-primary ml-1 align-middle"
          />
        </p>
      )}
    </div>
  );
}
