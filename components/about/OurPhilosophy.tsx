'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Star, Sliders, Sparkles } from 'lucide-react';

const pillars = [
  {
    icon: Star,
    title: 'Quality Without Compromise',
    desc: 'We carefully select only the best brands known for innovation, durability, and performance. Every product in our showroom meets global standards.',
    number: '01',
  },
  {
    icon: Sliders,
    title: 'Precision & Personalization',
    desc: 'No two riders are the same. Our team ensures every customer gets the right fit, the right bike, and the right guidance tailored to their needs.',
    number: '02',
  },
  {
    icon: Leaf,
    title: 'Sustainability in Motion',
    desc: 'We actively promote cycling as a cleaner, greener alternative — contributing to a healthier city and a more sustainable future for Odisha.',
    number: '03',
  },
  {
    icon: Sparkles,
    title: 'Community First',
    desc: 'Cycle World is more than a store. We nurture a thriving local cycling community through events, workshops, and rider support programs.',
    number: '04',
  },
];

export default function OurPhilosophy() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      style={{ background: '#f7f7f5', padding: 'clamp(48px, 8vw, 80px) clamp(16px, 5vw, 24px)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: 'clamp(28px, 5vw, 48px)' }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '6px 16px', borderRadius: '999px',
            background: '#fff', border: '1px solid #e2e2e2',
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#888',
            whiteSpace: 'nowrap',
          }}>
            <Leaf style={{ width: '11px', height: '11px', color: '#555', flexShrink: 0 }} />
            Our Philosophy
          </span>
        </motion.div>

        {/* Header Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(20px, 4vw, 40px)',
          alignItems: 'flex-end',
          marginBottom: 'clamp(32px, 5vw, 56px)',
          borderBottom: '1px solid #e8e8e8',
          paddingBottom: 'clamp(28px, 5vw, 48px)',
        }}>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 style={{
              fontSize: 'clamp(24px, 5vw, 50px)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#111',
              textTransform: 'uppercase',
              margin: 0,
            }}>
              WE BELIEVE<br />
              <span style={{
                color: '#E8320A',
                fontStyle: 'italic',
                fontWeight: 300,
                fontFamily: 'Georgia, serif',
              }}>
                cycling is a lifestyle.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{
              color: '#555',
              fontSize: 'clamp(13px, 2vw, 15px)',
              lineHeight: 1.8,
              fontWeight: 500,
              margin: 0,
            }}
          >
            At Cycle World, our philosophy goes beyond selling bicycles. Every decision
            we make — from the brands we stock to the service we deliver — is grounded in
            a set of core beliefs that put riders first.
          </motion.p>
        </div>

        {/* Pillar Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: 'clamp(10px, 2vw, 16px)',
        }}>
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
              style={{
                background: '#fff',
                border: '1px solid #ebebeb',
                borderRadius: 'clamp(14px, 2vw, 18px)',
                padding: 'clamp(18px, 3vw, 28px) clamp(16px, 2.5vw, 24px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Number watermark */}
              <span style={{
                position: 'absolute', top: '14px', right: '16px',
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 900, color: '#f0f0ee',
                lineHeight: 1, letterSpacing: '-0.04em',
                userSelect: 'none', pointerEvents: 'none',
              }}>
                {p.number}
              </span>

              {/* Icon */}
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: '#f5f5f3', border: '1px solid #e8e8e8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 'clamp(14px, 2.5vw, 20px)',
                flexShrink: 0,
              }}>
                <p.icon style={{ width: '15px', height: '15px', color: '#333' }} />
              </div>

              <h4 style={{
                fontSize: 'clamp(13px, 1.8vw, 14px)',
                fontWeight: 800,
                color: '#111',
                marginBottom: '8px',
                letterSpacing: '-0.01em',
                lineHeight: 1.3,
              }}>
                {p.title}
              </h4>

              <p style={{
                fontSize: 'clamp(12px, 1.6vw, 13px)',
                color: '#777',
                lineHeight: 1.7,
                margin: 0,
              }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}