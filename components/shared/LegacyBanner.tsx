'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function LegacyBanner() {
  return (
    <section className="relative w-full h-[60vh] sm:h-[80vh] overflow-hidden flex items-center justify-center bg-[#030303]">
      {/* Background Image with Slow Zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/hl-y3-series-banner.webp"
          alt="Legacy Reimagined"
          fill
          className="object-cover object-center opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-transparent to-transparent opacity-50" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 bg-white/5">
            <span className="w-2 h-2 rounded-full bg-[#E8320A] animate-pulse" />
            Legacy Reimagined
            <span className="w-2 h-2 rounded-full bg-[#E8320A] animate-pulse" />
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter leading-[1.1] mb-6"
        >
          Forged in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8320A] to-[#FF6B00]">Heritage.</span> <br className="hidden sm:block" />
          Engineered for <span className="italic font-serif font-light text-white">Tomorrow.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-lg sm:text-xl text-white/70 max-w-2xl font-medium leading-relaxed"
        >
          A symphony of motion and power, designed to transcend the ordinary. Every ride is a statement. Every journey, an evolution.
        </motion.p>
      </div>
    </section>
  );
}
