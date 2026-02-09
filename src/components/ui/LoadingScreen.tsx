import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export default function LoadingScreen() {
  const isLoading = useAppStore((s) => s.isLoading);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      // Brief delay so user sees the completed state before fade-out
      const timer = setTimeout(() => setShow(false), 400);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-primary)]"
        >
          {/* Globe wireframe icon */}
          <motion.svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-8 text-[var(--text-primary)] opacity-60"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4" ry="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M4.5 7h15" />
            <path d="M4.5 17h15" />
          </motion.svg>

          {/* Loading indicator */}
          <div className="w-48">
            <div className="h-px w-full overflow-hidden rounded-full bg-current/10">
              <motion.div
                className="h-full bg-current/40"
                animate={{ x: ['-100%', '100%'] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: 'easeInOut',
                }}
                style={{ width: '40%' }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-xs tracking-widest text-[var(--text-primary)] opacity-40">
              LOADING
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
