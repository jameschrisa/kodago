"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImagePlus, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore, type SelectedPhoto } from "@/lib/store";

export function CaptureScreen() {
  const { photos, addPhotos, removePhoto, setScreen } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newPhotos: SelectedPhoto[] = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 10 - photos.length)
      .map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      }));
    if (newPhotos.length > 0) addPhotos(newPhotos);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-white">Pick Your Photos</h1>
        <p className="text-sm text-white/40 mt-1">
          Select up to 10 photos for your carousel
        </p>
      </div>

      {/* Photo grid */}
      <div className="flex-1 overflow-y-auto px-5 pb-4">
        {photos.length === 0 ? (
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full aspect-[3/4] rounded-2xl border-2 border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center justify-center gap-4 active:bg-white/[0.05] transition-colors"
          >
            <div className="h-16 w-16 rounded-2xl bg-orange-500/10 flex items-center justify-center">
              <ImagePlus className="h-8 w-8 text-orange-400" />
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-white/70">
                Tap to add photos
              </p>
              <p className="text-xs text-white/30 mt-1">
                JPEG, PNG, WebP, HEIC
              </p>
            </div>
          </motion.button>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            <AnimatePresence mode="popLayout">
              {photos.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="relative aspect-square rounded-xl overflow-hidden bg-white/5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.previewUrl}
                    alt={`Photo ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                  {/* Number badge */}
                  <div className="absolute top-1.5 left-1.5 h-5 w-5 rounded-full bg-orange-500 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    className="absolute top-1.5 right-1.5 h-5 w-5 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center"
                  >
                    <X className="h-3 w-3 text-white/80" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add more button */}
            {photos.length < 10 && (
              <motion.button
                layout
                type="button"
                onClick={() => inputRef.current?.click()}
                className="aspect-square rounded-xl border border-dashed border-white/10 bg-white/[0.02] flex items-center justify-center active:bg-white/[0.05] transition-colors"
              >
                <ImagePlus className="h-6 w-6 text-white/30" />
              </motion.button>
            )}
          </div>
        )}
      </div>

      {/* Bottom action bar */}
      <div className="px-5 pb-8 pt-4 border-t border-white/[0.06]">
        <Button
          disabled={photos.length === 0}
          onClick={() => setScreen("vibe")}
          className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-400 text-lg font-bold text-white shadow-lg shadow-orange-500/20 disabled:opacity-30 disabled:shadow-none transition-all"
        >
          Choose Your Vibe
          <ChevronRight className="h-5 w-5 ml-2" />
        </Button>
        <p className="text-center text-xs text-white/25 mt-3">
          {photos.length}/10 photos selected
        </p>
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
