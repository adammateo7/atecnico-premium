"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;

    const tick = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(100, (elapsed / duration) * 100);
      setProgress(p);
      if (p < 100) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const hide = setTimeout(() => setVisible(false), duration + 400);
    return () => clearTimeout(hide);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center"
          >
            <div className="mb-8 flex justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full metallic-border text-lg font-semibold tracking-widest text-aluminum-100">
                AT
              </span>
            </div>
            <p className="font-[family-name:var(--font-cormorant)] text-3xl tracking-[0.35em] text-aluminum-100 md:text-4xl">
              ATÉCNICO
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.5em] text-aluminum-500">
              Premium Engineering
            </p>
          </motion.div>

          <div className="absolute bottom-[20%] w-48 md:w-64">
            <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-olive-800 via-olive-500 to-aluminum-400"
                style={{ scaleX: progress / 100 }}
                initial={{ scaleX: 0 }}
              />
            </div>
            <p className="mt-4 text-center font-mono text-[10px] tracking-widest text-aluminum-500">
              {Math.round(progress)}%
            </p>
          </div>

          <div className="absolute inset-0 cinematic-vignette pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
