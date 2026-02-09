import { motion } from 'framer-motion';
import { locations } from '../../data/locations';
import { useAppStore } from '../../store/useAppStore';
import { useEarthControls } from '../../hooks/useEarthControls';

export default function HUD() {
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const theme = useAppStore((s) => s.theme);
  const { flyToLocation, resetView } = useEarthControls();

  return (
    <nav className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 pb-[env(safe-area-inset-bottom)] sm:bottom-8">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className={`flex items-center gap-2 rounded-full px-3 py-2 backdrop-blur-md sm:gap-3 sm:px-4 ${
          theme === 'dark'
            ? 'border border-cyan-glow/20 bg-space-black/60'
            : 'border border-gray-200 bg-white/60'
        }`}
      >
        {/* Reset button */}
        <button
          onClick={resetView}
          type="button"
          className={`rounded-full px-3 py-1 font-mono text-xs transition-all ${
            selectedId === null
              ? theme === 'dark'
                ? 'bg-cyan-glow/20 text-cyan-glow'
                : 'bg-gray-200 text-gray-800'
              : theme === 'dark'
                ? 'text-gray-400 hover:text-cyan-glow'
                : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Overview
        </button>

        <div
          className={`h-4 w-px ${theme === 'dark' ? 'bg-cyan-glow/20' : 'bg-gray-300'}`}
        />

        {/* Location dots */}
        {locations.map((loc) => {
          const isActive = selectedId === loc.id;
          return (
            <button
              key={loc.id}
              onClick={() => flyToLocation(loc.id)}
              type="button"
              className="group relative flex items-center gap-2 p-1"
              aria-label={`Navigate to ${loc.title}`}
            >
              <motion.div
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  isActive
                    ? theme === 'dark'
                      ? 'bg-cyan-glow shadow-[0_0_8px_rgba(0,240,255,0.5)]'
                      : 'bg-gray-800'
                    : theme === 'dark'
                      ? 'bg-gray-600 group-hover:bg-cyan-glow/60'
                      : 'bg-gray-400 group-hover:bg-gray-600'
                }`}
                animate={isActive ? { scale: [1, 1.3, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              {/* Tooltip */}
              <span
                className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100 ${
                  theme === 'dark'
                    ? 'bg-space-black/80 text-cyan-glow'
                    : 'bg-white/90 text-gray-700 shadow'
                }`}
              >
                {loc.subtitle}
              </span>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
