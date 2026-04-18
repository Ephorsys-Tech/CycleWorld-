'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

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
    <span ref={ref} className="text-5xl lg:text-6xl font-black text-[#0D0D0D]">
      {count}{suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export default function StatsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '0px 0px -60px 0px' });

  return (
    <section className="py-20 lg:py-28 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -60px 0px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-[#E8320A]" />
            By The Numbers
            <span className="w-8 h-px bg-[#E8320A]" />
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0D0D0D] leading-tight">
            Odisha&apos;s Most Trusted<br />Cycle Distributor
          </h2>
        </motion.div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="text-center"
              whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(0,0,0,0.12)', transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm h-full">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="mt-2 text-base font-bold text-[#0D0D0D]">{stat.label}</div>
                <div className="mt-1 text-sm text-gray-400">{stat.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
