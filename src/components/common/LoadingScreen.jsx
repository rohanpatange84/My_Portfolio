import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotionPref();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return undefined;
    }
    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/40 bg-navy-900/90 shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              <span className="font-mono text-2xl font-bold text-gradient">
                {portfolioConfig.personal.initials}
              </span>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl border-t-2 border-cyan-400/80"
              />
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
                Initializing Portfolio
              </p>
              <div className="h-1 w-44 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="h-full w-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
