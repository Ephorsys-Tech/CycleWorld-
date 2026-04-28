'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  type?: 'reveal' | 'reveal-left' | 'reveal-right' | 'reveal-scale' | 'reveal-up';
  delay?: number;
  duration?: number;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = '',
  type = 'reveal-up',
  delay = 0,
  duration = 0.8,
  once = true,
}: ScrollRevealProps) {
  const variants = {
    hidden: {
      opacity: 0,
      y: type === 'reveal-up' || type === 'reveal' ? 60 : 0,
      x: type === 'reveal-left' ? -60 : type === 'reveal-right' ? 60 : 0,
      scale: type === 'reveal-scale' ? 0.9 : 1,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: duration,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for premium feel
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-10% 0px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
