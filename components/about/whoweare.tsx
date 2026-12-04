'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Bike, Shield, Wrench, Globe, Zap } from 'lucide-react';

const highlights = [
  { icon: Bike, label: 'Multi-Brand Showroom', desc: 'Road, MTB, hybrid & e-bikes under one roof' },
  { icon: Shield, label: 'Authorized Dealer', desc: '100% genuine products with full warranty' },
  { icon: Wrench, label: 'Excellent Service', desc: 'Providing excellent service all the time' },
  { icon: Globe, label: 'Global Brands', desc: 'World-class names, local accessibility' },
];

export default function WhoWeAre() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} style={{ background: '#f7f7f5', padding: 'clamp(40px, 8vw, 80px) clamp(16px, 4vw, 24px)', overflowX: 'hidden' }}>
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
            background: '#fff', border: '1px solid #e2e2e2',
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#888'
          }}>
            <Zap style={{ width: '11px', height: '11px', color: '#555' }} />
            Who We Are
          </span>
        </motion.div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',  // ✅ FIX: min() prevents overflow on small screens
          gap: '48px',
          alignItems: 'center',
          marginBottom: '48px'
        }}>
          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}  // ✅ FIX: was x: -50, caused horizontal overflow
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ minWidth: 0 }}  // ✅ FIX: prevents grid blowout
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
              CYCLE WORLD<br />
              <span style={{ color: '#E8320A', fontStyle: 'italic', fontWeight: 300, fontFamily: 'Georgia, serif' }}>
                BHUBANESWAR
              </span>
            </h2>

            <p style={{ color: '#333', fontSize: '15px', lineHeight: 1.8, marginBottom: '12px', fontWeight: 500 }}>
              Cycle World Bhubaneswar, under the aegis of the MIR International Group, is the city's premier destination for cycling enthusiasts,
              athletes, and fitness-driven individuals. Strategically located in{' '}
              <strong style={{ color: '#111' }}>Kalinga Nagar on Sum Hospital Road</strong>,
              we are a premium multi-brand bicycle showroom.
            </p>

            <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.8, marginBottom: '12px' }}>
              From high-performance road bikes and mountain bikes to cutting-edge electric bicycles,
              we bring globally recognized brands under one roof. Our mission is to elevate the cycling
              culture in Odisha — delivering complete riding experiences, not just products.
            </p>

            <p style={{ color: '#555', fontSize: '14px', lineHeight: 1.8, marginBottom: '28px' }}>
              As authorized distributors, every cycle carries a full manufacturer warranty and passes
              our rigorous in-house quality inspection by manufacturer-trained engineers.
            </p>

            {/* Location */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '10px 16px', borderRadius: '12px',
                background: '#fff', border: '1px solid #e0e0e0',
                maxWidth: '100%',
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#E8320A';
                e.currentTarget.style.background = '#FEF2F2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e0e0e0';
                e.currentTarget.style.background = '#fff';
              }}
            >
              <MapPin style={{ width: '14px', height: '14px', color: '#E8320A', flexShrink: 0 }} />
              <span style={{ color: '#333', fontSize: '13px', fontWeight: 600, wordBreak: 'break-word' }}>
                Kalinga Nagar, Sum Hospital Road, Bhubaneswar (Click to Open Map)
              </span>
            </a>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}  // ✅ FIX: was x: 50, caused horizontal overflow
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            style={{ minWidth: 0 }}  // ✅ FIX: prevents grid blowout
          >
            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #e5e5e5',
              aspectRatio: '4/3',
              background: '#eee'
            }}>
              <img
                src="https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Premium Cycle Showroom"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                  transition: 'transform 1.5s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
        }}>
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.09 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              style={{
                background: '#fff',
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
                background: '#f5f5f5', border: '1px solid #e8e8e8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                <h.icon style={{ width: '15px', height: '15px', color: '#333' }} />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#111', marginBottom: '3px' }}>
                  {h.label}
                </div>
                <div style={{ fontSize: '12px', color: '#888', lineHeight: 1.5 }}>
                  {h.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}