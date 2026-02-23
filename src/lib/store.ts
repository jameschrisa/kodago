import { create } from "zustand";
import type { PredefinedFilterName, Platform } from "./types";

// ---------------------------------------------------------------------------
// KodaGo Creation Flow State
// ---------------------------------------------------------------------------

export type Screen = "capture" | "vibe" | "generate" | "share";

export interface SelectedPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

export interface VibeConfig {
  theme: string;
  cameraProfileId: number;
  filter: PredefinedFilterName;
  captionStyle: "storyteller" | "minimalist" | "witty" | "educational" | "poetic";
  platforms: Platform[];
}

export interface GeneratedSlide {
  id: string;
  imageUrl: string;
  caption?: string;
}

interface KodaGoState {
  // Navigation
  screen: Screen;
  setScreen: (screen: Screen) => void;

  // Screen 1: Capture
  photos: SelectedPhoto[];
  addPhotos: (photos: SelectedPhoto[]) => void;
  removePhoto: (id: string) => void;
  reorderPhotos: (photos: SelectedPhoto[]) => void;
  clearPhotos: () => void;

  // Screen 2: Vibe
  vibe: VibeConfig;
  setVibe: (updates: Partial<VibeConfig>) => void;

  // Screen 3: Generate
  isGenerating: boolean;
  generationProgress: number;
  slides: GeneratedSlide[];
  setGenerating: (v: boolean) => void;
  setProgress: (v: number) => void;
  setSlides: (slides: GeneratedSlide[]) => void;

  // Screen 5: Share
  caption: string;
  setCaption: (v: string) => void;

  // Reset
  reset: () => void;
}

const DEFAULT_VIBE: VibeConfig = {
  theme: "",
  cameraProfileId: 7, // Kodak EasyShare
  filter: "earlybird",
  captionStyle: "storyteller",
  platforms: ["instagram"],
};

export const useStore = create<KodaGoState>((set) => ({
  screen: "capture",
  setScreen: (screen) => set({ screen }),

  photos: [],
  addPhotos: (newPhotos) =>
    set((state) => ({ photos: [...state.photos, ...newPhotos].slice(0, 10) })),
  removePhoto: (id) =>
    set((state) => ({ photos: state.photos.filter((p) => p.id !== id) })),
  reorderPhotos: (photos) => set({ photos }),
  clearPhotos: () => set({ photos: [] }),

  vibe: DEFAULT_VIBE,
  setVibe: (updates) =>
    set((state) => ({ vibe: { ...state.vibe, ...updates } })),

  isGenerating: false,
  generationProgress: 0,
  slides: [],
  setGenerating: (v) => set({ isGenerating: v }),
  setProgress: (v) => set({ generationProgress: v }),
  setSlides: (slides) => set({ slides }),

  caption: "",
  setCaption: (v) => set({ caption: v }),

  reset: () =>
    set({
      screen: "capture",
      photos: [],
      vibe: DEFAULT_VIBE,
      isGenerating: false,
      generationProgress: 0,
      slides: [],
      caption: "",
    }),
}));
