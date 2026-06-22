

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Magnetic from '@/components/shared/Magnetic';

const testimonials = [
  {
    name: 'Sanjay',
    location: 'Bhubaneswar, Odisha',
    rating: 5,
    text: 'Simply best in town. Huge collection of quality branded cycles & E-bikes. Do try!',
    initials: 'S',
    color: '#E8320A',
  },
  {
    name: 'Ranjan Panda',
    location: 'Near Kalinga Studio Chowk',
    rating: 5,
    text: 'Good shop and service. Near Kalinga studio chowk. Very convenient location and great experience overall.',
    initials: 'RP',
    color: '#0066CC',
  },
  {
    name: 'Biswajit Sethi',
    location: 'Bhubaneswar, Odisha',
    rating: 5,
    text: 'Best deal you can find! Absolutely worth every rupee spent. Highly satisfied with my purchase.',
    initials: 'BS',
    color: '#009933',
  },
  {
    name: 'Nitesh Kumar Jani',
    location: 'Bhubaneswar, Odisha',
    rating: 5,
    text: 'Very good store. Service is good. Staff is helpful and the overall shopping experience was great.',
    initials: 'NJ',
    color: '#8B0000',
  },
  {
    name: 'MIR INL',
    location: 'SUM Hospital Road, Bhubaneswar',
    rating: 5,
    text: 'Do visit CycleWorld on SUM Hospital Road for the latest high performance E-bikes from GoZero Electric, UK. Amazing collection of electric bikes!',
    initials: 'MI',
    color: '#CC4400',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-[#0D0D0D]">
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/Toronto_Banner_Road_Final.jpg"
          alt="Testimonial Background"
          fill
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/75 to-[#0D0D0D]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-transparent to-[#0D0D0D]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal type="reveal-up" className="text-center mb-12 sm:mb-20">
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-[#E8320A]" />
            Testimonials
            <span className="w-8 h-px bg-[#E8320A]" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
            What Our Customers Say
          </h2>
        </ScrollReveal>

        <div className="relative max-w-4xl mx-auto">
          <Quote className="absolute -top-10 -left-10 w-32 h-32 text-white/5 -z-10 rotate-12" />

          <div className="bg-[#1A1A1A] rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-14 shadow-2xl relative z-10 overflow-hidden border border-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex gap-1.5 mb-8">
                  {Array.from({ length: testimonials[active].rating }).map((_, j) => (
                    <Star key={j} className="w-6 h-6 text-[#E8320A] fill-[#E8320A]" />
                  ))}
                </div>

                <p className="text-white text-base sm:text-lg md:text-2xl leading-relaxed font-medium mb-8 sm:mb-10 max-w-3xl">
                  &ldquo;{testimonials[active].text}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-black shrink-0 shadow-lg"
                    style={{ background: testimonials[active].color }}
                  >
                    {testimonials[active].initials}
                  </div>
                  <div className="text-left">
                    <div className="font-black text-white text-lg">{testimonials[active].name}</div>
                    <div className="text-white/50 font-medium text-sm tracking-wide uppercase">{testimonials[active].location}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-12">
            <Magnetic strength={0.4}>
              <button
                onClick={prev}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:border-[#E8320A] bg-white/5 hover:bg-[#E8320A] text-white transition-all duration-300 group"
              >
                <ChevronLeft className="w-6 h-6 text-white group-hover:text-white transition-colors" />
              </button>
            </Magnetic>

            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-500 ${i === active ? 'w-10 h-2.5 bg-[#E8320A]' : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>

            <Magnetic strength={0.4}>
              <button
                onClick={next}
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:border-[#E8320A] bg-white/5 hover:bg-[#E8320A] text-white transition-all duration-300 group"
              >
                <ChevronRight className="w-6 h-6 text-white group-hover:text-white transition-colors" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}