'use client';

import { motion } from 'framer-motion';

const brands = [
  { name: 'FIREFOX', tagline: 'Performance Rides' },
  { name: 'TARONTO', tagline: 'Urban Commute' },
  { name: 'NORWAY', tagline: 'Rugged Comfort' },
  { name: 'HERCULES', tagline: 'Built Tough' },
  { name: 'MACH CITY', tagline: 'Rediscover City Cycling' },
  { name: 'KAYA', tagline: 'Eco Comfort' },
  { name: 'HERO LECTRO', tagline: 'Smart Electric' },
  { name: 'VAAN', tagline: 'Premium E-Bikes' },
  { name: 'TI CYCLES', tagline: 'Murugappa Group' },
  { name: 'PRO BIKE', tagline: 'Premium Accessories' },
  { name: 'SYNCROSS', tagline: 'Precision Components' },
  { name: 'VANNUM', tagline: 'Safety & Quality' },
];

export default function BrandsMarquee() {
  const doubled = [...brands, ...brands];

  return (
    <section className="py-8 bg-[#0D0D0D] border-y border-white/5 overflow-hidden">
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1920] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {doubled.map((brand, i) => (
          <div key={i} className="flex items-center gap-4 px-12 text-white/80 shrink-0">
            <span className="text-[#E8320A] text-xl font-black tracking-tighter uppercase italic">{brand.name}</span>
            <span className="text-white/10 text-lg">/</span>
            <span className="text-white/30 text-sm font-medium tracking-wide uppercase">{brand.tagline}</span>
            <div className="ml-10 w-2 h-2 rounded-full bg-[#E8320A]/30 border border-[#E8320A]/10 shadow-[0_0_10px_rgba(232,50,10,0.2)]" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}