import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";
import { Smile } from "lucide-react";

// REPLACE: Add real photo URLs here — currently using the 3 converted photos
const PHOTOS = [
  { src: "/media/img_6098.jpg", label: "WISH #1" },
  { src: "/media/img_6099.jpg", label: "WISH #2" },
  { src: "/media/img_6140.jpg", label: "WISH #3" },
];

const VIDEOS = [
  { src: "/media/video_6100.mov", label: "VIDEO WISH #1" },
  { src: "/media/video_9074.mov", label: "VIDEO WISH #2" },
];

export default function Chapter7({ onNext }: { onNext: () => void }) {
  const [showGallery, setShowGallery] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleTextComplete = () => {
    setTimeout(() => {
      setShowGallery(true);
      setTimeout(() => setShowButton(true), 2200);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%", opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute inset-0 flex flex-col items-center justify-start p-4 sm:p-8 bg-[#0c0f14] overflow-y-auto"
    >
      <div className="max-w-4xl w-full pt-16 sm:pt-20 pb-20 flex flex-col items-center">
        {!showGallery ? (
          <div className="text-center w-full max-w-xl flex items-center justify-center min-h-[40vh]">
            <Typewriter
              lines={[
                "A birthday wish from me was expected.",
                "But I thought your birthday should create a few more smiles too.",
              ]}
              onComplete={handleTextComplete}
              pauseBetweenLines={2000}
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full text-center"
          >
            <h2 className="text-3xl font-serif mb-2 text-primary">Little Smiles</h2>
            <p className="text-muted-foreground font-serif italic text-sm mb-10">
              Birthday wishes, just for you.
            </p>

            {/* ── Two Videos side by side (stacked on mobile) ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {VIDEOS.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.2, duration: 0.9 }}
                  className="rounded-lg overflow-hidden border border-primary/30 shadow-[0_0_24px_rgba(212,168,83,0.10)] bg-card"
                >
                  <video
                    src={v.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="py-3 font-mono text-xs tracking-widest text-muted-foreground border-t border-primary/10">
                    {v.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* ── Three Photo Cards ── */}
            <div className="grid grid-cols-3 gap-4">
              {PHOTOS.map((photo, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.7 }}
                  className="bg-card border border-primary/20 p-2 rounded shadow-[0_0_12px_rgba(212,168,83,0.08)] group overflow-hidden"
                >
                  <div className="aspect-[3/4] bg-muted rounded-sm overflow-hidden">
                    {photo.src ? (
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Smile size={32} className="text-muted-foreground/30" />
                      </div>
                    )}
                  </div>
                  <div className="py-3 font-mono text-xs tracking-widest text-muted-foreground">
                    {photo.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: showButton ? 1 : 0 }}
              className="mt-14"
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
