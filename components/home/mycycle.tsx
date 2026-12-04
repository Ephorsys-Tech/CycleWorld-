'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import React from 'react';

interface GlowConfig {
  w: number;
  h: number;
  top?: string;
  left?: string;
  right?: number;
  bottom?: string;
  t?: string;
  bg: string;
}

interface Hotspot {
  id: string;
  label: string;
  top: string;
  left: string;
}

export default function CyclePage() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const tX = useRef(0);
  const tY = useRef(0);
  const rX = useRef(0);
  const rY = useRef(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Inject styles on client only — no SSR mismatch
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600&display=swap');
      @keyframes hpulse {
        0%,100%{transform:scale(1);opacity:1}
        50%{transform:scale(1.8);opacity:0}
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

  useEffect(() => {
    let startTime: number | null = null;
    const loop = (now: number) => {
      if (!startTime) startTime = now;
      const floatY = Math.sin((now - startTime) * 0.0011) * 9;
      rX.current = lerp(rX.current, tX.current, 0.07);
      rY.current = lerp(rY.current, tY.current, 0.07);
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${rX.current}deg) rotateY(${rY.current}deg) translateY(${floatY}px)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const fromPointer = useCallback((cx: number, cy: number) => {
    if (!sceneRef.current) return;
    const r = sceneRef.current.getBoundingClientRect();
    tY.current = ((cx - r.left - r.width / 2) / (r.width / 2)) * 18;
    tX.current = -((cy - r.top - r.height / 2) / (r.height / 2)) * 12;
  }, []);

  const resetTilt = useCallback(() => { tX.current = 0; tY.current = 0; }, []);

  const hotspots: Hotspot[] = [
    { id: 'frame',  label: 'Carbon Frame', top: '24%', left: '56%' },
    { id: 'wheels', label: 'Aero Wheels',  top: '62%', left: '80%' },
    { id: 'head',   label: 'Head Tube',    top: '22%', left: '63%' },
    { id: 'brakes', label: 'Disc Brakes',  top: '60%', left: '18%' },
  ];

  const glows: GlowConfig[] = [
    { w: 700, h: 700, top: '50%', left: '50%', t: 'translate(-50%,-50%)', bg: 'rgba(232,50,10,.08)' },
    { w: 300, h: 300, top: '10%', right: -80,  bg: 'rgba(232,50,10,.05)' },
    { w: 200, h: 200, bottom: '15%', left: '-60px', bg: 'rgba(255,255,255,.03)' },
  ];

  return (
    <div style={{
      background: '#0D0D0D', minHeight: '100vh', width: '100%',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', position: 'relative', overflow: 'hidden',
      padding: '48px 16px 80px', fontFamily: "'Inter', sans-serif",
    }}>

      {/* Background glows */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {glows.map((c, i) => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            width: c.w, height: c.h, top: c.top, left: c.left,
            right: c.right, bottom: c.bottom,
            transform: c.t,
            background: `radial-gradient(circle,${c.bg} 0%,transparent 70%)`,
          }} />
        ))}
      </div>

      {/* Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 30, height: 1.5, background: '#E8320A' }} />
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#E8320A' }}>
          Premium Collection 2025
        </span>
        <div style={{ width: 30, height: 1.5, background: '#E8320A' }} />
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(3rem,8vw,5.5rem)', color: '#fff',
        lineHeight: .95, letterSpacing: '.02em',
        textAlign: 'center', marginBottom: 10, position: 'relative', zIndex: 1,
      }}>
        Engineered for <span style={{ color: '#E8320A' }}>Speed</span>
      </h1>

      <p style={{
        fontSize: 'clamp(.85rem,2vw,1rem)', color: '#999',
        textAlign: 'center', maxWidth: 480, lineHeight: 1.7,
        marginBottom: 48, fontWeight: 300, position: 'relative', zIndex: 1,
      }}>
        Carbon-forged. Precision-tuned. Every component crafted for riders who demand the extraordinary.
      </p>

      {/* 3D Scene */}
      <div
        ref={sceneRef}
        onMouseMove={(e) => fromPointer(e.clientX, e.clientY)}
        onMouseLeave={resetTilt}
        onTouchMove={(e) => { e.preventDefault(); fromPointer(e.touches[0].clientX, e.touches[0].clientY); }}
        onTouchEnd={resetTilt}
        style={{
          width: '100%', maxWidth: 700, perspective: 1400,
          cursor: 'crosshair', position: 'relative', marginBottom: 52, zIndex: 1,
        }}
      >
        <div ref={cardRef} style={{
          width: '100%', aspectRatio: '16/9', position: 'relative',
          transformStyle: 'preserve-3d', willChange: 'transform',
        }}>
          <div style={{
            width: '100%', height: '100%', borderRadius: 28,
            background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
          }}>
            <div style={{ width: '90%', height: '90%', position: 'relative' }}>
              <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" fill="none" style={{ width: '100%', height: '100%' }}>
                {/* Rear Wheel */}
                <circle cx="118" cy="210" r="80" stroke="#fff" strokeWidth="6"/>
                <circle cx="118" cy="210" r="67" stroke="#888" strokeWidth="1"/>
                <circle cx="118" cy="210" r="9" fill="#E8320A"/>
                <g stroke="#aaa" strokeWidth="1.1">
                  <line x1="118" y1="130" x2="118" y2="290"/>
                  <line x1="38"  y1="210" x2="198" y2="210"/>
                  <line x1="61"  y1="153" x2="175" y2="267"/>
                  <line x1="61"  y1="267" x2="175" y2="153"/>
                  <line x1="96"  y1="133" x2="140" y2="287"/>
                  <line x1="41"  y1="188" x2="195" y2="232"/>
                  <line x1="41"  y1="232" x2="195" y2="188"/>
                  <line x1="96"  y1="287" x2="140" y2="133"/>
                </g>

                {/* Front Wheel */}
                <circle cx="390" cy="210" r="80" stroke="#fff" strokeWidth="6"/>
                <circle cx="390" cy="210" r="67" stroke="#888" strokeWidth="1"/>
                <circle cx="390" cy="210" r="9" fill="#E8320A"/>
                <g stroke="#aaa" strokeWidth="1.1">
                  <line x1="390" y1="130" x2="390" y2="290"/>
                  <line x1="310" y1="210" x2="470" y2="210"/>
                  <line x1="333" y1="153" x2="447" y2="267"/>
                  <line x1="333" y1="267" x2="447" y2="153"/>
                  <line x1="368" y1="133" x2="412" y2="287"/>
                  <line x1="313" y1="188" x2="467" y2="232"/>
                  <line x1="313" y1="232" x2="467" y2="188"/>
                  <line x1="368" y1="287" x2="412" y2="133"/>
                </g>

                {/* Bottom Bracket / Chainring */}
                <circle cx="230" cy="210" r="30" stroke="#ccc" strokeWidth="4"/>
                <circle cx="230" cy="210" r="20" stroke="#aaa" strokeWidth="1.5"/>
                <circle cx="230" cy="210" r="5" fill="#E8320A"/>

                {/* Chain */}
                <path d="M230 238 Q174 262 118 219" stroke="#999" strokeWidth="2" strokeDasharray="4 3"/>

                {/* Frame */}
                <path d="M300 80 L118 210"  stroke="#fff" strokeWidth="13" strokeLinecap="round"/>
                <path d="M230 210 L300 80"  stroke="#fff" strokeWidth="11" strokeLinecap="round"/>
                <path d="M300 80 L218 92"   stroke="#ddd" strokeWidth="9"  strokeLinecap="round"/>
                <path d="M230 210 L118 210" stroke="#fff" strokeWidth="8"  strokeLinecap="round"/>
                <path d="M218 92 L118 210"  stroke="#ddd" strokeWidth="7"  strokeLinecap="round"/>

                {/* Fork */}
                <path d="M338 116 L390 210" stroke="#fff" strokeWidth="10" strokeLinecap="round"/>
                <path d="M300 80 L338 116"  stroke="#E8320A" strokeWidth="13" strokeLinecap="round"/>

                {/* Handlebar */}
                <path d="M338 116 L358 90"  stroke="#ccc" strokeWidth="7"  strokeLinecap="round"/>
                <path d="M336 82 Q360 74 368 95" stroke="#bbb" strokeWidth="6" strokeLinecap="round"/>

                {/* Seat */}
                <path d="M196 85 Q218 74 245 78 Q260 80 260 85 Q260 90 240 91 Q215 92 196 85Z" fill="#fff" stroke="#666" strokeWidth="1"/>
                <line x1="220" y1="87" x2="218" y2="112" stroke="#888" strokeWidth="5" strokeLinecap="round"/>

                {/* Accents */}
                <path d="M262 142 L300 80" stroke="#E8320A" strokeWidth="3" strokeLinecap="round" opacity=".65"/>
                <path d="M355 88 Q340 130 338 116" stroke="#888" strokeWidth="1.2" strokeLinecap="round"/>

                {/* Valve stems */}
                <line x1="118" y1="129" x2="118" y2="141" stroke="#666" strokeWidth="2.5"/>
                <line x1="390" y1="129" x2="390" y2="141" stroke="#666" strokeWidth="2.5"/>
              </svg>

              {/* Hotspots */}
              {hotspots.map((h) => (
                <div
                  key={h.id}
                  onMouseEnter={() => setActiveHotspot(h.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  style={{ position: 'absolute', top: h.top, left: h.left, width: 28, height: 28, cursor: 'pointer', zIndex: 10 }}
                >
                  <div style={{
                    position: 'absolute', inset: 0, borderRadius: '50%',
                    background: 'rgba(232,50,10,.18)',
                    animation: 'hpulse 2.2s ease-in-out infinite',
                  }}/>
                  <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: 12, height: 12, borderRadius: '50%',
                    background: '#E8320A', border: '2px solid #fff',
                    boxShadow: '0 2px 8px rgba(232,50,10,.5)', zIndex: 2,
                  }}/>
                  {activeHotspot === h.id && (
                    <div style={{
                      position: 'absolute', bottom: 'calc(100% + 10px)',
                      left: '50%', transform: 'translateX(-50%)',
                      background: '#111', color: '#fff',
                      fontSize: 11, fontWeight: 600,
                      padding: '5px 11px', borderRadius: 8,
                      whiteSpace: 'nowrap', pointerEvents: 'none',
                    }}>
                      {h.label}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Shadow */}
            <div style={{
              position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)',
              width: '55%', height: 18, borderRadius: '50%',
              background: 'radial-gradient(ellipse,rgba(0,0,0,.13) 0%,transparent 70%)',
              pointerEvents: 'none',
            }}/>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 11, color: '#666', textAlign: 'center', marginTop: -36, marginBottom: 36, letterSpacing: '.06em', position: 'relative', zIndex: 1 }}>
        Move cursor over cycle to rotate
      </p>
    </div>
  );
}