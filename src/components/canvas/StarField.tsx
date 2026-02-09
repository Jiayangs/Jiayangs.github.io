import { Stars } from '@react-three/drei';
import { useAppStore } from '../../store/useAppStore';

export function StarField() {
  const theme = useAppStore((s) => s.theme);

  if (theme === 'light') return null;

  return (
    <Stars
      radius={50}
      depth={50}
      count={3000}
      factor={4}
      fade
      speed={1}
    />
  );
}
