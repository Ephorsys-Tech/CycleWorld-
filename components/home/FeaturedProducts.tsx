'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Magnetic from '@/components/shared/Magnetic';

const categories = [
  {
    id: 'kids',
    label: 'Kids Cycles',
    image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '20+ Models',
    desc: 'Safe & colorful cycles for children aged 3–14',
  },
  {
    id: 'mtb',
    label: 'Mountain Bikes',
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '35+ Models',
    desc: 'Built for trails, hills, and rough terrain adventures',
  },
  {
    id: 'gear',
    label: 'Gear Cycles',
    image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '25+ Models',
    desc: 'Multi-speed cycles for smooth urban & highway rides',
  },
  {
    id: 'electric',
    label: 'Electric Cycles',
    image: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '15+ Models',
    desc: 'Eco-friendly electric bikes for effortless commuting',
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-20">
          <ScrollReveal type="reveal-left">
            <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
              <span className="w-8 h-px bg-[#E8320A]" />
              Our Collection
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Find Your<br />Perfect Ride
            </h2>
          </ScrollReveal>
          
          <ScrollReveal type="reveal-right">
            <Magnetic strength={0.3}>
              <Link
                href="/products"
                className="group flex items-center gap-3 px-6 py-3 border border-white/20 text-white font-bold rounded-full hover:border-[#E8320A] bg-white/5 hover:bg-[#E8320A] bg-backdrop-blur-sm transition-all duration-300"
              >
                View All Collection
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.id} delay={i * 100} type="reveal-up">
              <Link href={`/products?category=${cat.id}`} className="block group">
                <div className="relative rounded-3xl overflow-hidden bg-[#1A1A1A] aspect-[4/5] shadow-xl border border-white/5 group-hover:border-white/20 transition-colors duration-500">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/20 to-transparent transition-opacity duration-500" />
                  
                  <div className="absolute top-6 left-6">
                    <span className="px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md border border-white/10 text-white text-[10px] font-black uppercase tracking-wider rounded-full">
                      {cat.count}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white text-2xl font-black mb-2 opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                      {cat.label}
                    </h3>
                    <p className="text-white/60 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {cat.desc}
                    </p>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                      <span className="inline-flex items-center gap-2 text-[#E8320A] font-bold text-sm">
                        Explore <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
