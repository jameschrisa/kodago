"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Share,
  Copy,
  Check,
  ChevronLeft,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { toast } from "sonner";

export function ShareScreen() {
  const { slides, caption, setCaption, setScreen, reset } = useStore();
  const [copied, setCopied] = useState(false);

  const handleCopyCaption = async () => {
    if (!caption) return;
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      toast.success("Caption copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy");
    }
  };

  const handleShare = async () => {
    if (!navigator.share) {
      toast.error("Sharing not supported on this device");
      return;
    }

    try {
      // Convert preview URLs to blobs for native sharing
      const files: File[] = [];
      for (const slide of slides) {
        try {
          const res = await fetch(slide.imageUrl);
          const blob = await res.blob();
          files.push(new File([blob], `kodago-slide-${slide.id}.jpg`, { type: blob.type }));
        } catch {
          // Skip slides that fail to fetch
        }
      }

      await navigator.share({
        title: "My KodaGo Carousel",
        text: caption || undefined,
        files: files.length > 0 ? files : undefined,
      });
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        toast.error("Share cancelled");
      }
    }
  };

  const handleDownload = () => {
    slides.forEach((slide, i) => {
      const link = document.createElement("a");
      link.href = slide.imageUrl;
      link.download = `kodago-slide-${i + 1}.jpg`;
      link.click();
    });
    toast.success(`${slides.length} slides downloaded`);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setScreen("vibe")}
          className="h-9 w-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:bg-white/10"
        >
          <ChevronLeft className="h-5 w-5 text-white/60" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Ready to Share</h1>
          <p className="text-xs text-white/40">
            {slides.length} slides created
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="h-9 w-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:bg-white/10"
        >
          <RotateCcw className="h-4 w-4 text-white/60" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-6">
        {/* Slide preview strip */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
          <AnimatePresence>
            {slides.map((slide, i) => (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="flex-shrink-0 w-32 aspect-[4/5] rounded-xl overflow-hidden bg-white/5 relative"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.imageUrl}
                  alt={`Slide ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md bg-black/60 text-[10px] font-bold text-white/80">
                  {i + 1}/{slides.length}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Caption editor */}
        <div>
          <label className="text-sm font-semibold text-white/60 mb-2 block">
            Caption
          </label>
          <div className="relative">
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a caption for your post..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/25 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500/40"
            />
            {caption && (
              <button
                type="button"
                onClick={handleCopyCaption}
                className="absolute top-3 right-3 h-7 w-7 rounded-lg bg-white/[0.06] flex items-center justify-center active:bg-white/10"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-green-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-white/40" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-5 pb-8 pt-4 border-t border-white/[0.06] space-y-3">
        <Button
          onClick={handleShare}
          className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-400 text-lg font-bold text-white shadow-lg shadow-orange-500/20 transition-all"
        >
          <Share className="h-5 w-5 mr-2" />
          Share
        </Button>
        <Button
          variant="outline"
          onClick={handleDownload}
          className="w-full h-12 rounded-2xl border-white/[0.08] bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white font-semibold transition-all"
        >
          <Download className="h-5 w-5 mr-2" />
          Download All
        </Button>
      </div>
    </div>
  );
}
