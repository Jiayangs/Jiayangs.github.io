import { useAppStore } from '../store/useAppStore';
import { getCameraTargetTuple, latLonToTuple } from '../lib/geo';
import { locations } from '../data/locations';

export function useEarthControls() {
  const selectLocation = useAppStore((s) => s.selectLocation);
  const setCameraTarget = useAppStore((s) => s.setCameraTarget);
  const setAutoRotate = useAppStore((s) => s.setAutoRotate);

  const flyToLocation = (locationId: string) => {
    const loc = locations.find((l) => l.id === locationId);
    if (!loc) return;

    const camPos = getCameraTargetTuple(loc.lat, loc.lon, 2.5);
    const lookAt = latLonToTuple(loc.lat, loc.lon);

    setAutoRotate(false);
    setCameraTarget(camPos, lookAt);
    selectLocation(locationId);
  };

  const resetView = () => {
    setAutoRotate(true);
    setCameraTarget([0, 0, 3], [0, 0, 0]);
    selectLocation(null);
  };

  return { flyToLocation, resetView };
}
