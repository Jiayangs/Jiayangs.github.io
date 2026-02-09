import { create } from 'zustand';
import type { Vector3Tuple } from 'three';

export interface AppState {
  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  initTheme: () => void;

  // Earth rotation
  autoRotate: boolean;
  rotationSpeed: number;
  setAutoRotate: (val: boolean) => void;

  // Selection
  selectedLocationId: string | null;
  selectLocation: (id: string | null) => void;

  // Camera
  cameraTarget: Vector3Tuple;
  lookAtTarget: Vector3Tuple;
  setCameraTarget: (pos: Vector3Tuple, lookAt: Vector3Tuple) => void;

  // UI
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Theme - defaults to light, initTheme() reads system preference
  theme: 'light',
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
        localStorage.setItem('theme', next);
      }
      return { theme: next };
    }),
  initTheme: () => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    const theme =
      stored === 'dark' || stored === 'light'
        ? stored
        : prefersDark
          ? 'dark'
          : 'light';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },

  // Earth rotation
  autoRotate: true,
  rotationSpeed: 0.15,
  setAutoRotate: (val) => set({ autoRotate: val }),

  // Selection
  selectedLocationId: null,
  selectLocation: (id) => set({ selectedLocationId: id }),

  // Camera
  cameraTarget: [0, 0, 3],
  lookAtTarget: [0, 0, 0],
  setCameraTarget: (pos, lookAt) =>
    set({ cameraTarget: pos, lookAtTarget: lookAt }),

  // UI
  isLoading: true,
  setIsLoading: (val) => set({ isLoading: val }),
}));
