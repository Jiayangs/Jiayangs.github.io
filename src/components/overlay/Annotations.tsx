import { Html } from '@react-three/drei';
import { latLonToVector3 } from '../../lib/geo';
import { useAppStore } from '../../store/useAppStore';
import { useEarthControls } from '../../hooks/useEarthControls';
import { locations } from '../../data/locations';

export function Annotations() {
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const theme = useAppStore((s) => s.theme);
  const { flyToLocation, resetView } = useEarthControls();

  return (
    <>
      {locations.map((loc) => {
        const pos = latLonToVector3(loc.lat, loc.lon, 1, 0.06);
        const isSelected = selectedId === loc.id;

        return (
          <Html
            key={loc.id}
            position={[pos.x, pos.y, pos.z]}
            center
            sprite
            distanceFactor={3}
            style={{ pointerEvents: 'auto' }}
          >
            <div
              onClick={() =>
                isSelected ? resetView() : flyToLocation(loc.id)
              }
              className={`cursor-pointer select-none transition-all duration-300 ${
                isSelected ? 'scale-110' : 'hover:scale-105'
              }`}
            >
              {/* Label */}
              <div
                className={`whitespace-nowrap rounded px-2 py-1 font-mono text-xs backdrop-blur-sm ${
                  theme === 'dark'
                    ? 'bg-space-black/70 text-cyan-glow'
                    : 'bg-white/70 text-gray-800'
                } ${isSelected ? 'border border-cyan-glow/50' : ''}`}
              >
                {loc.title}
              </div>

              {/* Expanded detail card */}
              {isSelected && (
                <div
                  className={`mt-2 w-48 rounded-lg p-3 font-sans text-sm backdrop-blur-md sm:w-56 ${
                    theme === 'dark'
                      ? 'border border-cyan-glow/20 bg-space-black/80 text-gray-200'
                      : 'border border-gray-200 bg-white/90 text-gray-700'
                  }`}
                >
                  <p className="font-semibold">{loc.subtitle}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      theme === 'dark' ? 'text-cyan-glow/70' : 'text-gray-500'
                    }`}
                  >
                    {loc.period}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed">
                    {loc.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {loc.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                          theme === 'dark'
                            ? 'bg-cyan-glow/10 text-cyan-glow'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Html>
        );
      })}
    </>
  );
}
