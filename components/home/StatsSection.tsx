'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const stats = [
  { value: 18, suffix: '+', label: 'Years of Experience', desc: 'Serving Odisha since 2005' },
  { value: 50, suffix: 'K+', label: 'Happy Customers', desc: 'Across Odisha & beyond' },
  { value: 8, suffix: '+', label: 'Premium Brands', desc: 'All under one roof' },
  { value: 500, suffix: '+', label: 'Retail Partners', desc: 'Pan India network' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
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
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-5xl lg:text-6xl font-black text-[#0D0D0D]">
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-[#E8320A]" />
            By The Numbers
            <span className="w-8 h-px bg-[#E8320A]" />
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0D0D0D] leading-tight">
            Odisha&apos;s Most Trusted<br />Cycle Distributor
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-400">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="mt-2 text-base font-bold text-[#0D0D0D]">{stat.label}</div>
                <div className="mt-1 text-sm text-gray-400">{stat.desc}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
