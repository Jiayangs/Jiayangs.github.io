import { lazy, Suspense, useEffect } from 'react';
import ThemeToggle from './ui/ThemeToggle';
import HUD from './ui/HUD';
import LoadingScreen from './ui/LoadingScreen';
import { useAppStore } from '../store/useAppStore';

// Code-split: Three.js bundle loads separately from main UI
const EarthScene = lazy(() => import('./canvas/EarthScene'));

export default function App() {
  const initTheme = useAppStore((s) => s.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <>
      <Suspense fallback={null}>
        <EarthScene />
      </Suspense>
      <LoadingScreen />
      <ThemeToggle />
      <HUD />
    </>
  );
}
