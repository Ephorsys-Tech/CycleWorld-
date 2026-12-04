'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, TrendingUp, Heart, Users } from 'lucide-react';

const points = [
  { icon: Heart, label: 'Born from Passion', desc: 'Founded by cyclists, for cyclists' },
  { icon: TrendingUp, label: 'Market Gap Identified', desc: 'Premium bikes were hard to access locally' },
  { icon: BookOpen, label: 'Flagship Showroom', desc: 'More than retail — a community hub' },
  { icon: Users, label: 'All Rider Levels', desc: 'Beginners to elite professionals' },
];

export default function OurStory() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} style={{ background: '#fff', padding: 'clamp(40px, 8vw, 80px) clamp(16px, 4vw, 24px)', overflowX: 'hidden' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '6px 16px', borderRadius: '999px',
            background: '#f7f7f5', border: '1px solid #e2e2e2',
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#888'
          }}>
            <BookOpen style={{ width: '11px', height: '11px', color: '#555' }} />
            Our Story
          </span>
        </motion.div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', // ✅ FIXED
          gap: '48px',
          alignItems: 'center',
          marginBottom: '48px'
        }}>

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} // ✅ FIXED: was x: -50
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ minWidth: 0 }} // ✅ FIXED
          >
            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #e5e5e5',
              aspectRatio: '4/3',
              background: '#eee'
            }}>
              <img
                src="https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Our Story"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                  transition: 'transform 1.5s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} // ✅ FIXED: was x: 50
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            style={{ minWidth: 0 }} // ✅ FIXED
          >
            <h2 style={{
              fontSize: 'clamp(26px, 4vw, 46px)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#111',
              marginBottom: '20px',
              textTransform: 'uppercase'
            }}>
              OUR<br />
              <span style={{ color: '#E8320A', fontStyle: 'italic', fontWeight: 300, fontFamily: 'Georgia, serif' }}>
                STORY
              </span>
            </h2>

            <p style={{ color: '#333', fontSize: '15px', lineHeight: 1.8, marginBottom: '12px', fontWeight: 500 }}>
              Cycle World was born out of a{' '}
              <strong style={{ color: '#111' }}>deep passion for cycling</strong> and a vision
              to transform how Bhubaneswar rides. We identified a clear gap in the market — while
              cycling was growing, access to premium bikes, genuine parts, and expert guidance was limited.
            </p>

            <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.8, marginBottom: '12px' }}>
              As a proud unit of the MIR International Group, we established our flagship showroom to create more than just a
              retail space — it's a hub for the cycling community, backed by international standards of trade and premium service. Whether it's a beginner buying
              their first bicycle or a professional upgrading to elite gear, Cycle World has become the trusted destination for riders of all levels.
            </p>

            <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.8, marginBottom: '0' }}>
              Every decision we make, every brand we partner with, and every service we offer is
              driven by one simple belief: every rider deserves the best. That's the story we're
              still writing — one ride at a time.
            </p>
          </motion.div>
        </div>

        {/* Bottom Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
        }}>
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.09 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              style={{
                background: '#f7f7f5',
                border: '1px solid #ebebeb',
                borderRadius: '14px',
                padding: '18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <div style={{
                width: '36px', height: '36px', borderRadius: '9px',
                background: '#fff', border: '1px solid #e8e8e8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                <p.icon style={{ width: '15px', height: '15px', color: '#333' }} />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#111', marginBottom: '3px' }}>
                  {p.label}
                </div>
                <div style={{ fontSize: '12px', color: '#888', lineHeight: 1.5 }}>
                  {p.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}