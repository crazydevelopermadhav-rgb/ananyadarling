import React, { useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../typewriter";
import { Button } from "@/components/ui/button";
import { Smile, Play } from "lucide-react";

// REPLACE: Set this to the URL of the video (mp4, youtube embed, etc.)
const VIDEO_SRC = "";

// REPLACE: Add real photo URLs here (leave empty string to show placeholder)
const PHOTO_URLS: string[] = ["", "", "", ""];

export default function Chapter7({ onNext }: { onNext: () => void }) {
  const [showGallery, setShowGallery] = useState(false);
  const [showButton, setShowButton] = useState(false);

  const handleTextComplete = () => {
    setTimeout(() => {
      setShowGallery(true);
      setTimeout(() => setShowButton(true), 1800);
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
      <div className="max-w-4xl w-full pt-16 sm:pt-20 pb-16 flex flex-col items-center">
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
            transition={{ duration: 1.2 }}
            className="w-full text-center"
          >
            <h2 className="text-3xl font-serif mb-2 text-primary">Little Smiles</h2>
            <p className="text-muted-foreground font-serif italic text-sm mb-10">
              Birthday wishes, just for you.
            </p>

            {/* ── Featured Video ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9 }}
              className="mb-8"
            >
              <div className="relative mx-auto max-w-xl rounded-lg overflow-hidden border border-primary/30 shadow-[0_0_30px_rgba(212,168,83,0.12)] bg-card">
                {VIDEO_SRC ? (
                  <video
                    src={VIDEO_SRC}
                    controls
                    playsInline
                    className="w-full aspect-video object-cover"
                  />
                ) : (
                  /* REPLACE: swap VIDEO_SRC at the top of this file with your video URL */
                  <div className="aspect-video flex flex-col items-center justify-center bg-muted gap-3">
                    <div className="w-14 h-14 rounded-full border-2 border-primary/40 flex items-center justify-center">
                      <Play size={28} className="text-primary/60 ml-1" />
                    </div>
                    <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                      Video — Add your video here
                    </p>
                  </div>
                )}
                <div className="py-3 font-mono text-xs tracking-widest text-muted-foreground border-t border-primary/10">
                  SPECIAL VIDEO WISH
                </div>
              </div>
            </motion.div>

            {/* ── Photo Grid ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PHOTO_URLS.map((url, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.15, duration: 0.7 }}
                  className="bg-card border border-primary/20 p-2 rounded shadow-[0_0_12px_rgba(212,168,83,0.08)] group relative overflow-hidden"
                >
                  {/* REPLACE: add real photo URLs in PHOTO_URLS array at top of file */}
                  <div className="aspect-[3/4] bg-muted flex items-center justify-center rounded-sm overflow-hidden">
                    {url ? (
                      <img src={url} alt={`Wish ${i + 1}`} className="w-full h-full object-cover" />
                    ) : (
                      <Smile size={36} className="text-muted-foreground/30 group-hover:scale-110 transition-transform duration-700" />
                    )}
                  </div>
                  <div className="py-3 font-mono text-xs tracking-widest text-muted-foreground">
                    WISH #{i + 1}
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
