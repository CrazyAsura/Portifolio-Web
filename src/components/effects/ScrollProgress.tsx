'use client';

import { motion, useScroll, useSpring, useTransform } from 'motion/react';

/** Barra de progresso fina no topo da página, preenchida conforme o usuário desce. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, opacity }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-primary/60 via-primary to-primary shadow-[0_0_12px_var(--primary)]"
    />
  );
}
