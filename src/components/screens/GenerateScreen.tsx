"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";

/**
 * GenerateScreen — shows progress while carousel is being created.
 *
 * Phase 1 MVP: Simulates generation progress (no real API call yet).
 * In production this will POST to KodaPost's /api/v1/generate endpoint.
 */
export function GenerateScreen() {
  const { photos, vibe, setProgress, generationProgress, setSlides, setScreen, setGenerating } = useStore();
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setGenerating(true);

    // Simulate generation progress
    const slideCount = photos.length;
    let current = 0;

    const interval = setInterval(() => {
      current += 1;
      const progress = Math.min((current / slideCount) * 100, 100);
      setProgress(progress);

      if (current >= slideCount) {
        clearInterval(interval);

        // Create placeholder slides
        const slides = photos.map((photo, i) => ({
          id: `slide-${i}`,
          imageUrl: photo.previewUrl,
          caption: vibe.theme
            ? `${vibe.theme} — Slide ${i + 1}`
            : `Slide ${i + 1}`,
        }));

        setSlides(slides);
        setGenerating(false);
        setScreen("share");
      }
    }, 800);

    return () => clearInterval(interval);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const slideCount = photos.length;
  const completedSlides = Math.floor((generationProgress / 100) * slideCount);

  return (
    <div className="flex flex-col h-full items-center justify-center px-8">
      {/* Animated icon */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="mb-8"
      >
        <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-orange-500/20">
          <Sparkles className="h-10 w-10 text-white" />
        </div>
      </motion.div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-white mb-2">Creating Your Carousel</h1>
      <p className="text-sm text-white/40 mb-10 text-center">
        Koda is styling your photos with vintage magic...
      </p>

      {/* Slide progress bars */}
      <div className="w-full max-w-xs space-y-3">
        {Array.from({ length: slideCount }, (_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: i < completedSlides ? "100%" : i === completedSlides ? "60%" : "0%",
                }}
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-purple-500"
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs font-medium text-white/30 w-16 text-right">
              {i < completedSlides ? (
                <span className="text-green-400">Done</span>
              ) : i === completedSlides ? (
                <span className="text-orange-400 flex items-center gap-1">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  <span>Working</span>
                </span>
              ) : (
                "Queued"
              )}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Overall progress */}
      <p className="mt-8 text-sm text-white/30">
        {completedSlides}/{slideCount} slides ready
      </p>
    </div>
  );
}
