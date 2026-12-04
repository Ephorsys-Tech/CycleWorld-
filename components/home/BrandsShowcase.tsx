'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Magnetic from '@/components/shared/Magnetic';

const brands = [
  // Indian
  {
    name: 'Firefox',
    category: 'Indian',
    desc: 'Firefox lilFox brings together style, moments and endless tales of mischief.lilFox brings together style, moments and endless tales of mischief.',
    color: '#CC4400',
    icon: 'FF',
    logo: 'fire.png',
    founded: '2005',
  },
  {
    name: 'Taronto',
    category: 'Indian',
    desc: 'At Toronto Bicycles we are all about the thrill of the ride. Born from a love of biking',
    color: '#1A365D',
    icon: 'TR',
    logo: 'TORNATO.png',
    founded: '2012',
  },
  {
    name: 'Norway',
    category: 'Indian',
    desc: ' our bikes are crafted for the non-conformist, the adventurous, and the fitness enthusiasts.',
    color: '#2D3748',
    icon: 'NW',
    logo: 'norway.png',
    founded: '2015',
  },
  {
    name: 'TI Cycles',
    category: 'Indian',
    desc: 'A legacy built on two wheels and endless passion TI Cycles, a proud Murugappa Group company — where heritage meets every horizon.',
    color: '#1A202C',
    icon: 'TI',
    logo: 'TI.svg',
    founded: '1949',
  },
  // Hercules Group
  {
    name: 'Hercules',
    category: 'Hercules & Co.',
    desc: 'The symbol of strength and ruggedness for decades. Built tough to handle all Indian terrains.',
    color: '#2B6CB0',
    icon: 'HC',
    logo: 'hercules.png',
    founded: '1951',
  },
  {
    name: 'Mach City',
    category: 'Hercules & Co.',
    desc: 'Lightweight and stylish urban bicycles designed to help you rediscover the joy of city riding.',
    color: '#319795',
    icon: 'MC',
    logo: 'machcity.png',
    founded: '2015',
  },
  {
    name: 'Kaya',
    category: 'Hercules & Co.',
    desc: 'Eco-friendly, modern comfort bicycles designed for active and healthy lifestyles.',
    color: '#D69E2E',
    icon: 'KY',
    logo: 'Caya-Font-White.webp',
    founded: '2021',
    darkBg: true,
  },
  // Electric
  {
    name: 'Hero Lectro',
    category: 'Electric',
    desc: "India's leading smart electric cycle brand, offering pedal-assist and throttle modes for effortless commuting.",
    color: '#22543D',
    icon: 'HL',
    logo: 'HERO LECTRO.png',
    founded: '2016',
  },
  {
    name: 'Vaan',
    category: 'Electric',
    desc: 'Premium smart electric bikes blending eco-conscious design with cutting-edge styling and performance.',
    color: '#005F73',
    icon: 'VN',
    logo: 'VAAN.png',
    founded: '2020',
  },

];

export default function BrandsShowcase() {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const handleImageError = (brandName: string) => {
    setFailedLogos((prev) => ({ ...prev, [brandName]: true }));
  };

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-20">
          <ScrollReveal type="reveal-left">
            <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
              <span className="w-8 h-px bg-[#E8320A]" />
              Our Partners
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Brands We<br />
              <span className="text-[#E8320A]">Deal With</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal type="reveal-right">
            <p className="text-white/50 text-lg max-w-xs leading-relaxed">
              Cycle World is the new premium cycling brand from MIR International,
              bringing global bicycle expertise and trusted service to Bhubaneswar.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, i) => (
            <ScrollReveal key={brand.name} delay={i * 100} type="reveal-up">
              <div
                className="group h-full p-8 rounded-[2rem] border border-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden shadow-lg hover:shadow-xl flex flex-col gap-6"
                style={{
                  background: `linear-gradient(135deg, ${brand.color} 0%, rgba(0, 0, 0, 0.45) 100%)`,
                  backgroundColor: brand.color,
                }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Header section with Logo & Title/Tags */}
                <div className="flex items-center gap-5 relative z-10">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md relative overflow-hidden border shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: brand.darkBg ? 'rgba(20, 20, 20, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                      borderColor: brand.darkBg ? `${brand.color}60` : `${brand.color}40`,
                    }}
                  >
                    {/* Brand logo (if present and hasn't failed), or initials fallback */}
                    {brand.logo && !failedLogos[brand.name] ? (
                      <img
                        src={brand.logo.startsWith('http') ? brand.logo : encodeURI(`/brands/${brand.logo}`)}
                        alt={`${brand.name} logo`}
                        className={`absolute inset-0 w-full h-full object-contain p-2.5 z-20 transition-opacity duration-300 ${
                          brand.darkBg ? '' : 'mix-blend-multiply'
                        }`}
                        onError={() => handleImageError(brand.name)}
                      />
                    ) : (
                      <span className="z-10 font-black text-lg uppercase tracking-wider select-none" style={{ color: brand.color }}>
                        {brand.icon}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <h3 className="font-bold text-white text-xl tracking-tight truncate transition-colors duration-300">
                        {brand.name}
                      </h3>
                      <span className="text-white/60 text-[10px] font-medium tracking-wide uppercase shrink-0">Est. {brand.founded}</span>
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-[9px] font-black text-white uppercase tracking-wider">
                        {brand.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description - spans full width below logo/title header */}
                <div className="relative z-10 flex-1">
                  <p className="text-white/85 text-sm sm:text-base leading-relaxed">{brand.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal type="reveal-up" delay={200} className="text-center mt-20 flex justify-center">
          <Magnetic strength={0.2}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-bold rounded-full hover:border-white/50 bg-white/5 hover:bg-white/10 transition-all duration-300"
            >
              Browse All Products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </ScrollReveal>
      </div>
    </section>
  );
}
