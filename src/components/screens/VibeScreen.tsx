"use client";

import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Camera,
  Palette,
  MessageSquare,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { PREDEFINED_FILTERS } from "@/lib/filter-presets";
import { FILTER_NAME_ORDER } from "@/lib/filter-presets";
import type { PredefinedFilterName, Platform } from "@/lib/types";

// ---------------------------------------------------------------------------
// Camera profiles (subset for mobile — matched to KodaPost IDs)
// ---------------------------------------------------------------------------

const CAMERA_OPTIONS = [
  { id: 7, name: "Kodak EasyShare", emoji: "📷" },
  { id: 9, name: "Polaroid 600", emoji: "📸" },
  { id: 10, name: "iPhone 3G", emoji: "📱" },
  { id: 2, name: "Canon PowerShot", emoji: "🎞️" },
  { id: 4, name: "Olympus Camedia", emoji: "🌅" },
  { id: 1, name: "Sony Mavica", emoji: "💾" },
];

const CAPTION_STYLES = [
  { id: "storyteller" as const, label: "Storyteller", emoji: "📖" },
  { id: "minimalist" as const, label: "Minimalist", emoji: "✨" },
  { id: "witty" as const, label: "Witty", emoji: "😏" },
  { id: "educational" as const, label: "Educational", emoji: "🎓" },
  { id: "poetic" as const, label: "Poetic", emoji: "🌙" },
];

const PLATFORM_OPTIONS: { id: Platform; label: string; emoji: string }[] = [
  { id: "instagram", label: "Instagram", emoji: "📷" },
  { id: "tiktok", label: "TikTok", emoji: "🎵" },
  { id: "linkedin", label: "LinkedIn", emoji: "💼" },
  { id: "x", label: "X", emoji: "𝕏" },
  { id: "youtube_shorts", label: "Shorts", emoji: "▶️" },
  { id: "reddit", label: "Reddit", emoji: "🤖" },
];

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function VibeScreen() {
  const { vibe, setVibe, setScreen } = useStore();

  const togglePlatform = (p: Platform) => {
    const current = vibe.platforms;
    if (current.includes(p)) {
      if (current.length > 1) setVibe({ platforms: current.filter((x) => x !== p) });
    } else {
      setVibe({ platforms: [...current, p] });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header with back */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setScreen("capture")}
          className="h-9 w-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:bg-white/10"
        >
          <ChevronLeft className="h-5 w-5 text-white/60" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">Set the Vibe</h1>
          <p className="text-xs text-white/40">Style your carousel</p>
        </div>
      </div>

      {/* Scrollable content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="flex-1 overflow-y-auto px-5 pb-6 space-y-7"
      >
        {/* Theme / Story */}
        <motion.div variants={fadeUp}>
          <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
            <MessageSquare className="h-4 w-4" />
            What&apos;s your story?
          </label>
          <input
            type="text"
            value={vibe.theme}
            onChange={(e) => setVibe({ theme: e.target.value })}
            placeholder="e.g., Weekend trip to the coast..."
            className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/25 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500/40"
          />
        </motion.div>

        {/* Camera Style */}
        <motion.div variants={fadeUp}>
          <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
            <Camera className="h-4 w-4" />
            Camera Style
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {CAMERA_OPTIONS.map((cam) => (
              <button
                key={cam.id}
                type="button"
                onClick={() => setVibe({ cameraProfileId: cam.id })}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  vibe.cameraProfileId === cam.id
                    ? "bg-orange-500/15 border-orange-500/40 text-orange-300"
                    : "bg-white/[0.03] border-white/[0.08] text-white/50 active:bg-white/[0.06]"
                }`}
              >
                <span className="mr-1.5">{cam.emoji}</span>
                {cam.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Film Filter */}
        <motion.div variants={fadeUp}>
          <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
            <Palette className="h-4 w-4" />
            Film Filter
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {FILTER_NAME_ORDER.map((filterName) => {
              const def = PREDEFINED_FILTERS[filterName];
              return (
                <button
                  key={filterName}
                  type="button"
                  onClick={() => setVibe({ filter: filterName as PredefinedFilterName })}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    vibe.filter === filterName
                      ? "bg-purple-500/15 border-purple-500/40 text-purple-300"
                      : "bg-white/[0.03] border-white/[0.08] text-white/50 active:bg-white/[0.06]"
                  }`}
                >
                  {def.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Caption Vibe */}
        <motion.div variants={fadeUp}>
          <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
            <MessageSquare className="h-4 w-4" />
            Caption Vibe
          </label>
          <div className="grid grid-cols-3 gap-2">
            {CAPTION_STYLES.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => setVibe({ captionStyle: style.id })}
                className={`px-3 py-3 rounded-xl border text-sm font-medium text-center transition-all ${
                  vibe.captionStyle === style.id
                    ? "bg-orange-500/15 border-orange-500/40 text-orange-300"
                    : "bg-white/[0.03] border-white/[0.08] text-white/50 active:bg-white/[0.06]"
                }`}
              >
                <span className="text-lg block mb-0.5">{style.emoji}</span>
                {style.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Platforms */}
        <motion.div variants={fadeUp}>
          <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
            <Share2 className="h-4 w-4" />
            Platforms
          </label>
          <div className="flex flex-wrap gap-2">
            {PLATFORM_OPTIONS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePlatform(p.id)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  vibe.platforms.includes(p.id)
                    ? "bg-orange-500/15 border-orange-500/40 text-orange-300"
                    : "bg-white/[0.03] border-white/[0.08] text-white/50 active:bg-white/[0.06]"
                }`}
              >
                <span className="mr-1.5">{p.emoji}</span>
                {p.label}
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom action bar */}
      <div className="px-5 pb-8 pt-4 border-t border-white/[0.06]">
        <Button
          onClick={() => setScreen("generate")}
          className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-400 text-lg font-bold text-white shadow-lg shadow-orange-500/20 transition-all"
        >
          Create Carousel
          <ChevronRight className="h-5 w-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
