"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { KodaGoIcon } from "@/components/icons";
import { CaptureScreen } from "@/components/screens/CaptureScreen";
import { VibeScreen } from "@/components/screens/VibeScreen";
import { GenerateScreen } from "@/components/screens/GenerateScreen";
import { ShareScreen } from "@/components/screens/ShareScreen";

const SCREEN_ORDER = ["capture", "vibe", "generate", "share"] as const;

function getDirection(from: string, to: string): number {
  const fromIdx = SCREEN_ORDER.indexOf(from as (typeof SCREEN_ORDER)[number]);
  const toIdx = SCREEN_ORDER.indexOf(to as (typeof SCREEN_ORDER)[number]);
  return toIdx >= fromIdx ? 1 : -1;
}

export default function Home() {
  const screen = useStore((s) => s.screen);

  return (
    <div className="h-[100dvh] flex flex-col bg-zinc-950 overflow-hidden">
      {/* Compact top bar */}
      <header className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center">
            <KodaGoIcon className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-sm font-bold text-white tracking-tight">
            KodaGo
          </span>
        </div>

        {/* Step indicator dots */}
        <div className="flex items-center gap-1.5">
          {SCREEN_ORDER.map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s === screen
                  ? "w-6 bg-orange-500"
                  : SCREEN_ORDER.indexOf(s) <
                    SCREEN_ORDER.indexOf(screen as (typeof SCREEN_ORDER)[number])
                  ? "w-1.5 bg-orange-500/40"
                  : "w-1.5 bg-white/10"
              }`}
            />
          ))}
        </div>
      </header>

      {/* Screen content with slide transitions */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={screen}
            initial={{ x: getDirection("capture", screen) * 100 + "%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: getDirection(screen, "share") * -100 + "%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0"
          >
            {screen === "capture" && <CaptureScreen />}
            {screen === "vibe" && <VibeScreen />}
            {screen === "generate" && <GenerateScreen />}
            {screen === "share" && <ShareScreen />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
