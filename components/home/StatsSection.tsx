'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

const stats = [
  { value: 9, suffix: '+', label: 'Years of Experience', desc: 'Serving Odisha since 2017' },
  { value: 3, suffix: 'K+', label: 'Happy Customers', desc: 'Across Odisha & beyond' },
  { value: 8, suffix: '+', label: 'Premium Brands', desc: 'All under one roof' },
  { value: 100, suffix: '+', label: 'Retail Partners', desc: 'Pan India network' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
      {count}<span className="text-[#E8320A]">{suffix}</span>
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 sm:mb-20">
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-[#E8320A]" />
            By The Numbers
            <span className="w-8 h-px bg-[#E8320A]" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
            Odisha&apos;s Most Trusted<br />Cycle Distributor and Dealer
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal
              key={i}
              type="reveal-up"
              delay={i * 100}
              className="h-full"
            >
              <div className="group relative bg-[#1A1A1A] rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 h-full transition-all duration-500 hover:shadow-2xl hover:shadow-[#E8320A]/5 hover:-translate-y-2 border border-white/5 hover:border-white/10 flex flex-col justify-center">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="mt-4 text-lg font-black text-white uppercase tracking-tight">{stat.label}</div>
                <div className="mt-1 text-sm text-white/50 font-medium">{stat.desc}</div>
                
                <div className="absolute top-6 right-6 w-12 h-12 bg-white/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#E8320A] rounded-full" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
