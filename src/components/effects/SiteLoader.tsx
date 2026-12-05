'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const SESSION_KEY = 'lt-loader-seen';
const MIN_DURATION = 1100;
const MAX_DURATION = 3500;

/**
 * Tela de carregamento com o monograma "lt.".
 * Renderizada no HTML do servidor para cobrir a página antes da hidratação.
 * Aparece uma vez por sessão; o script do <head> adiciona `loader-skip` ao <html>
 * nas visitas seguintes, e o <noscript> a esconde quando não há JavaScript.
 */
export default function SiteLoader({ label }: { label: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (root.classList.contains('loader-skip') || reduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, MIN_DURATION - (performance.now() - start));
      window.setTimeout(() => {
        setVisible(false);
        try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
      }, wait);
    };

    root.style.overflow = 'hidden';
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const cap = window.setTimeout(finish, MAX_DURATION);

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(cap);
      root.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!visible) document.documentElement.style.overflow = '';
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-loader"
          role="status"
          aria-live="polite"
          aria-label={label}
          className="site-loader fixed inset-0 z-[200] flex items-center justify-center bg-background"
          initial={false}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="flex flex-col items-center gap-6"
            exit={{ scale: 0.92, y: -8, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="relative flex size-24 items-center justify-center">
              <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                <circle cx="48" cy="48" r="46" fill="none" stroke="currentColor" strokeWidth="1" className="text-border" />
                <circle
                  cx="48"
                  cy="48"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  pathLength={1}
                  className="site-loader-ring text-primary"
                />
              </svg>
              <span className="site-loader-mark font-serif text-4xl italic text-primary">lt.</span>
            </div>
            <span className="site-loader-name font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Leon Trindade
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
