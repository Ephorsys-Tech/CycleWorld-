'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from '@/components/shared/Magnetic';

const slides = [
  {
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Mountain Series',
    heading: ['Ride Beyond', 'Your Limits'],
    sub: 'Premium MTB & Gear cycles for the serious rider. Explore our exclusive collection.',
  },
  {
    image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Urban Mobility',
    heading: ['City Rides,', 'Reimagined'],
    sub: 'Electric & hybrid cycles for modern commuters. Eco-friendly, efficient, elegant.',
  },
  {
    image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Kids Collection',
    heading: ['Fun Starts', 'On Two Wheels'],
    sub: 'Safe, colorful, and durable cycles designed specially for young adventurers.',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0D0D0D]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col justify-center flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 sm:pt-24">
        <div className="max-w-3xl">
          {/* Brand Presentation */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-8 flex flex-col gap-1.5"
          >
            <span className="text-white text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-none">
              Cycle<span className="text-[#E8320A]">World</span>
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-1">
              <span className="text-white/60 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
                A Unit of MIR International Group
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="text-[#E8320A] text-[9px] sm:text-[10px] font-bold tracking-[0.15em] uppercase">
                Your Cycle & E-Bike Source
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-px bg-[#E8320A]" />
            <span className="text-[#E8320A] text-xs font-bold tracking-widest uppercase">
              {slide.label}
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.92] tracking-tight mb-6 sm:mb-8">
            {slide.heading.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ translateY: '110%' }}
                  animate={{ translateY: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.6 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-white"
                >
                  {i === 1 ? (
                    <>
                      <span className="text-[#E8320A]">{line.split(' ')[0]}</span>
                      {' ' + line.split(' ').slice(1).join(' ')}
                    </>
                  ) : (
                    line
                  )}
                </motion.div>
              </div>
            ))}
          </h1>

          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-white/65 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10 max-w-xl"
          >
            {slide.sub}
          </motion.p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5">
            <Magnetic strength={0.4}>
              <Link
                href="/products"
                className="group flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#E8320A] text-white font-bold rounded-full hover:bg-[#c42b08] transition-all duration-300 shadow-xl shadow-[#E8320A]/20 w-full sm:w-auto"
              >
                Explore Products
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            
            <Magnetic strength={0.3}>
              <a
                href="https://wa.me/917846912697"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 border-2 border-white/20 text-white font-bold rounded-full hover:border-white/40 hover:bg-white/5 transition-all duration-300 w-full sm:w-auto"
              >
                Get in Touch
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-12 sm:mt-20 mb-6 sm:mb-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="group relative h-8 flex items-center"
              aria-label={`Slide ${i + 1}`}
            >
              <div className={`h-1 rounded-full transition-all duration-500 ${
                i === current ? 'w-12 bg-[#E8320A]' : 'w-6 bg-white/20 group-hover:bg-white/40'
              }`} />
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 right-8 z-10 hidden lg:flex flex-col gap-4"
      >
        <div className="flex items-center gap-3 text-white/50 text-[10px] font-bold tracking-widest uppercase">
          <Award className="w-3.5 h-3.5 text-[#E8320A]" />
          Authorised Dealer
        </div>
        <div className="flex items-center gap-3 text-white/50 text-[10px] font-bold tracking-widest uppercase">
          <Shield className="w-3.5 h-3.5 text-[#E8320A]" />
          Trusted since 2017
        </div>
      </motion.div>

      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10 hidden sm:flex">
        <span className="text-white/30 text-[10px] font-black tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ top: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-[#E8320A] absolute" 
          />
        </div>
      </div>
    </section>
  );
}
