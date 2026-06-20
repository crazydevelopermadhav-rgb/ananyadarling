import { useEffect, useRef, useState, useCallback } from "react";

// Generates a soft ambient pad using Web Audio API — no external files, no CORS.
// Creates a gentle chord (root + fifth + octave) with slow vibrato and reverb-like delay.

export function useAmbientMusic() {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [started, setStarted] = useState(false);

  const buildGraph = useCallback(() => {
    if (ctxRef.current) return; // already built

    const ctx = new AudioContext();
    ctxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 4);
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    // Delay node for a lush "reverb-like" tail
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.38;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.45;
    delay.connect(feedback);
    feedback.connect(delay);
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.3;
    delay.connect(wetGain);
    wetGain.connect(masterGain);

    // Notes: C3, G3, C4, E4 — soft major chord
    const freqs = [130.81, 196.0, 261.63, 329.63];

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;

      // Slow vibrato per voice
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.12 + i * 0.04;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = freq * 0.003;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      const voiceGain = ctx.createGain();
      voiceGain.gain.value = 0.22 - i * 0.03;

      osc.connect(voiceGain);
      voiceGain.connect(masterGain);
      voiceGain.connect(delay);
      osc.start();
    });
  }, []);

  const start = useCallback(() => {
    if (started) return;
    setStarted(true);
    buildGraph();
  }, [started, buildGraph]);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (!started) {
      start();
      return;
    }
    if (!gainRef.current || !ctxRef.current) return;
    const next = !isMuted;
    setIsMuted(next);
    const now = ctxRef.current.currentTime;
    gainRef.current.gain.cancelScheduledValues(now);
    gainRef.current.gain.setValueAtTime(gainRef.current.gain.value, now);
    gainRef.current.gain.linearRampToValueAtTime(next ? 0 : 0.09, now + 1.2);
  }, [started, isMuted, start]);

  // Start on first user gesture
  useEffect(() => {
    const handler = () => start();
    window.addEventListener("click", handler, { once: true });
    window.addEventListener("keydown", handler, { once: true });
    window.addEventListener("touchstart", handler, { once: true });
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("keydown", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [start]);

  useEffect(() => {
    return () => {
      ctxRef.current?.close();
    };
  }, []);

  return { isMuted, toggleMute };
}
