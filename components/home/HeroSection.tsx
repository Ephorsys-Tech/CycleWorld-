'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Shield, Award, Truck } from 'lucide-react';

const slides = [
  {
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Mountain Series',
    heading: ['Ride Beyond', 'Your Limits'],
    sub: 'Premium MTB & Gear cycles for the serious rider. Explore our exclusive collection.',
  },
  {
    image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Urban Mobility',
    heading: ['City Rides,', 'Reimagined'],
    sub: 'Electric & hybrid cycles for modern commuters. Eco-friendly, efficient, elegant.',
  },
  {
    image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=1600',
    label: 'Kids Collection',
    heading: ['Fun Starts', 'On Two Wheels'],
    sub: 'Safe, colorful, and durable cycles designed specially for young adventurers.',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 600);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt={s.label}
            className="w-full h-full object-cover hero-scale-in"
            style={{
              transform: i === current && !animating ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 6s ease-out',
            }}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/92 via-[#0D0D0D]/60 to-[#0D0D0D]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/50 via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col justify-center flex-1 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24">
        <div className="max-w-3xl">
          <div
            className={`inline-flex items-center gap-2 mb-6 transition-all duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <span className="w-8 h-px bg-[#E8320A]" />
            <span className="text-[#E8320A] text-xs font-bold tracking-widest uppercase">
              {slide.label}
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl xl:text-8xl font-black leading-[0.92] tracking-tight mb-6">
            {slide.heading.map((line, i) => (
              <span key={i} className="hero-text-line">
                <span
                  className={`hero-text-inner text-white ${i === 1 ? 'delay-200' : 'delay-100'}`}
                  style={{
                    animationName: animating ? 'none' : 'heroTextReveal',
                    opacity: animating ? 0 : undefined,
                    transform: animating ? 'translateY(110%)' : undefined,
                  }}
                >
                  {i === 1 ? (
                    <>
                      <span className="text-[#E8320A]">{line.split(' ')[0]}</span>
                      {' ' + line.split(' ').slice(1).join(' ')}
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={`text-white/65 text-lg md:text-xl leading-relaxed mb-10 max-w-xl transition-all duration-700 ${
              animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
            }`}
          >
            {slide.sub}
          </p>

          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.6s' }}
          >
            <Link
              href="/products"
              className="group flex items-center gap-3 px-8 py-4 bg-[#E8320A] text-white font-bold rounded-full hover:bg-[#c42b08] transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-[#E8320A]/30"
            >
              Explore Products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hello!%20I%20want%20to%20enquire%20about%20your%20cycles."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:border-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-16 mb-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setAnimating(true); setTimeout(() => { setCurrent(i); setAnimating(false); }, 600); }}
              className={`transition-all duration-400 rounded-full ${
                i === current ? 'w-8 h-2 bg-[#E8320A]' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden lg:flex flex-col items-center gap-6">
        <div className="flex flex-col gap-4">
          {[
            { icon: Shield, text: 'Trusted Since 2005' },
            { icon: Award, text: 'Authorised Dealer' },
            { icon: Truck, text: 'Pan India Delivery' },
          ].map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-white/70 text-xs font-medium bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
            >
              <Icon className="w-3.5 h-3.5 text-[#E8320A]" />
              {text}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-white/20 relative overflow-hidden">
          <div className="w-full bg-[#E8320A] animate-scroll-dot" style={{ height: '40%', position: 'absolute', top: 0 }} />
        </div>
      </div>
    </section>
  );
}
