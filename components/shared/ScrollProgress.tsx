'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function ScrollProgress() {
  const [visible, setVisible] = useState(false);

  const scrollProgress = useMotionValue(0);
  const smoothProgress = useSpring(scrollProgress, { damping: 28, stiffness: 160, mass: 0.5 });

  const bikeTop = useTransform(smoothProgress, [0, 100], ['0%', '100%']);
  const trackHeight = useTransform(smoothProgress, [0, 100], ['0%', '100%']);
  const wheelSpin = useTransform(smoothProgress, [0, 100], [0, 2160]);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.set(percent);
    setVisible(scrollTop > 80);
  }, [scrollProgress]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 20 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-4 sm:right-6 z-40 hidden md:flex flex-col items-center pointer-events-none"
      style={{ top: '12%', height: '76%' }}
    >
      {/* Track */}
      <div className="relative w-[2px] h-full rounded-full bg-white/[0.06] overflow-visible">
        {/* Filled portion */}
        <motion.div
          className="absolute top-0 left-0 w-full rounded-full"
          style={{
            height: trackHeight,
            background: 'linear-gradient(to bottom, #E8320A, rgba(232,50,10,0.15))',
          }}
        />

        {/* Bicycle riding down */}
        <motion.div
          className="absolute left-1/2"
          style={{ top: bikeTop, x: '-50%', y: '-50%' }}
        >
          {/* Soft glow */}
          <div
            className="absolute rounded-full blur-xl"
            style={{
              width: 48, height: 48,
              top: -8, left: -8,
              background: 'radial-gradient(circle, rgba(232,50,10,0.18) 0%, transparent 70%)',
            }}
          />

          {/* Cycle container */}
          <div
            className="relative flex items-center justify-center"
            style={{ width: 32, height: 32 }}
          >
            <svg
              viewBox="0 0 64 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                width: 32, height: 22,
                filter: 'drop-shadow(0 0 6px rgba(232,50,10,0.35))',
              }}
            >
              {/* ── Rear Wheel ── */}
              <motion.g style={{ rotate: wheelSpin, originX: '15px', originY: '32px' }}>
                <circle cx="15" cy="32" r="10" stroke="#E8320A" strokeWidth="2" />
                <circle cx="15" cy="32" r="7.5" stroke="#E8320A" strokeWidth="0.5" opacity="0.3" />
                {/* Spokes */}
                <line x1="15" y1="22" x2="15" y2="42" stroke="#E8320A" strokeWidth="0.6" opacity="0.55" />
                <line x1="5" y1="32" x2="25" y2="32" stroke="#E8320A" strokeWidth="0.6" opacity="0.55" />
                <line x1="7.9" y1="24.9" x2="22.1" y2="39.1" stroke="#E8320A" strokeWidth="0.5" opacity="0.35" />
                <line x1="22.1" y1="24.9" x2="7.9" y2="39.1" stroke="#E8320A" strokeWidth="0.5" opacity="0.35" />
              </motion.g>
              <circle cx="15" cy="32" r="1.5" fill="#E8320A" />

              {/* ── Front Wheel ── */}
              <motion.g style={{ rotate: wheelSpin, originX: '49px', originY: '32px' }}>
                <circle cx="49" cy="32" r="10" stroke="#fff" strokeWidth="2" />
                <circle cx="49" cy="32" r="7.5" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
                {/* Spokes */}
                <line x1="49" y1="22" x2="49" y2="42" stroke="#fff" strokeWidth="0.6" opacity="0.55" />
                <line x1="39" y1="32" x2="59" y2="32" stroke="#fff" strokeWidth="0.6" opacity="0.55" />
                <line x1="41.9" y1="24.9" x2="56.1" y2="39.1" stroke="#fff" strokeWidth="0.5" opacity="0.35" />
                <line x1="56.1" y1="24.9" x2="41.9" y2="39.1" stroke="#fff" strokeWidth="0.5" opacity="0.35" />
              </motion.g>
              <circle cx="49" cy="32" r="1.5" fill="#fff" />

              {/* ── Frame ── */}
              {/* Seat tube: seat → bottom bracket */}
              <line x1="25" y1="11" x2="28" y2="28" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              {/* Down tube: head → bottom bracket */}
              <line x1="40" y1="14" x2="28" y2="28" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              {/* Top tube: seat → head */}
              <line x1="25" y1="12" x2="40" y2="14" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              {/* Chain stay: BB → rear hub */}
              <line x1="28" y1="28" x2="15" y2="32" stroke="rgba(255,255,255,0.6)" strokeWidth="1.6" strokeLinecap="round" />
              {/* Seat stay: seat → rear hub */}
              <line x1="25" y1="12" x2="15" y2="32" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeLinecap="round" />
              {/* Fork: head → front hub */}
              <line x1="40" y1="14" x2="49" y2="32" stroke="#fff" strokeWidth="2" strokeLinecap="round" />

              {/* ── Crank / Pedal area ── */}
              <circle cx="28" cy="28" r="3.5" stroke="#E8320A" strokeWidth="1.2" fill="none" opacity="0.6" />
              <circle cx="28" cy="28" r="1" fill="#E8320A" />

              {/* ── Handlebar ── */}
              <path d="M40 14 L42 10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              <path d="M41.5 9 Q44 7 44.5 10" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" fill="none" />

              {/* ── Seat ── */}
              <line x1="22.5" y1="9.5" x2="27" y2="10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              {/* Seat post */}
              <line x1="25" y1="10" x2="25" y2="14" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />

              {/* ── Rider silhouette ── */}
              {/* Body lean */}
              <line x1="26" y1="8" x2="36" y2="2" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />
              {/* Head */}
              <circle cx="37" cy="1.5" r="2.5" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
              {/* Arm reaching to handlebar */}
              <path d="M34 3.5 Q38 6 42 9.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
