'use client';

import { motion } from 'framer-motion';

interface PageHeroProps {
  image: string;
  label?: string;
  heading: string[];          // Array of lines; last line gets accent color on first word
  subheading?: string;
  accentLine?: number;        // Which heading line index to apply accent (default: last)
  height?: 'full' | 'large' | 'medium'; // full=100vh, large=70vh, medium=50vh
  align?: 'left' | 'center';
  children?: React.ReactNode; // Optional extra content (badges, CTAs etc.)
  overlayIntensity?: 'light' | 'medium' | 'heavy'; // how dark the overlay is
}

const heights = {
  full: 'min-h-screen',
  large: 'min-h-[70vh]',
  medium: 'min-h-[50vh]',
};

const overlays = {
  light: 'from-[#0D0D0D]/70 via-[#0D0D0D]/40 to-transparent',
  medium: 'from-[#0D0D0D]/90 via-[#0D0D0D]/55 to-transparent',
  heavy: 'from-[#0D0D0D]/98 via-[#0D0D0D]/75 to-[#0D0D0D]/20',
};

export default function PageHero({
  image,
  label,
  heading,
  subheading,
  accentLine,
  height = 'large',
  align = 'left',
  children,
  overlayIntensity = 'medium',
}: PageHeroProps) {
  const accentIdx = accentLine ?? heading.length - 1;
  const isCenter = align === 'center';

  return (
    <section
      className={`relative ${heights[height]} flex flex-col overflow-hidden bg-[#0D0D0D]`}
    >
      {/* Background image with subtle Ken Burns */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1.03, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
      </motion.div>

      {/* Gradient overlay — left-to-transparent for left, center for center */}
      {isCenter ? (
        <>
          <div className="absolute inset-0 bg-[#0D0D0D]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/30" />
        </>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-r ${overlays[overlayIntensity]}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
        </>
      )}

      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px',
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col justify-center flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 ${
          isCenter ? 'items-center text-center' : ''
        }`}
      >
        <div className={isCenter ? 'max-w-4xl' : 'max-w-3xl'}>
          {/* Label */}
          {label && (
            <motion.div
              initial={{ opacity: 0, x: isCenter ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className={`inline-flex items-center gap-2 mb-5 ${isCenter ? 'justify-center' : ''}`}
            >
              <span className="w-8 h-px bg-[#E8320A]" />
              <span className="text-[#E8320A] text-[10px] font-black tracking-[0.22em] uppercase">
                {label}
              </span>
              <span className="w-8 h-px bg-[#E8320A]" />
            </motion.div>
          )}

          {/* Heading lines */}
          <h1
            className={`font-black leading-[0.9] tracking-tight mb-6 ${
              height === 'full'
                ? 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl'
                : height === 'large'
                ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
                : 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
            }`}
          >
            {heading.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  initial={{ translateY: '110%' }}
                  animate={{ translateY: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.5 + i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-white"
                >
                  {i === accentIdx ? (
                    // First word on accent line gets the red color
                    <>
                      <span className="text-[#E8320A]">{line.split(' ')[0]}</span>
                      {line.split(' ').length > 1 && ' ' + line.split(' ').slice(1).join(' ')}
                    </>
                  ) : (
                    line
                  )}
                </motion.div>
              </div>
            ))}
          </h1>

          {/* Subheading */}
          {subheading && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className={`text-white/60 text-base sm:text-lg leading-relaxed mb-8 ${
                isCenter ? 'max-w-2xl mx-auto' : 'max-w-xl'
              }`}
            >
              {subheading}
            </motion.p>
          )}

          {/* Extra content slot */}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D0D] to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 hidden sm:flex"
      >
        <span className="text-white/25 text-[9px] font-black tracking-[0.25em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ top: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-full h-1/2 bg-[#E8320A] absolute"
          />
        </div>
      </motion.div>
    </section>
  );
}