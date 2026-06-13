import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Magnetic from '@/components/shared/Magnetic';

const brands = [
  {
    name: 'GIANT',
    desc: "World's largest bicycle manufacturer, known for cutting-edge technology and global performance.",
    color: '#ffffff',
    icon: 'GI',
    logo: 'giant.png',
    founded: '1972',
  },
  {
    name: 'BERGAMONT',
    desc: 'German precision engineering crafting premium bikes for road, trail, and urban riding.',
    color: '#ffffff',
    icon: 'BG',
    logo: 'BERGAMONT.png',
    founded: '1993',
  },
  {
    name: 'AVANTI',
    desc: 'High-performance cycles built for speed, endurance, and elite competition.',
    color: '#0055A4',
    icon: 'AV',
    logo: 'AVANTI.png',
    founded: '1986',
  },
  {
    name: 'FIREFOX',
    desc: 'Premium performance bikes designed for enthusiasts and professional riders.',
    color: '#CC4400',
    icon: 'FF',
    logo: 'FIREFOX.png',
    founded: '2005',
  },
  {
    name: 'TI',
    desc: 'Titanium-crafted cycles delivering unmatched strength, lightness, and ride quality.',
    color: '#4A4A4A',
    icon: 'TI',
    logo: 'TI.svg',
    founded: '2000',
  },
  {
    name: 'VAAN',
    desc: 'Aerodynamic speed-focused bikes blending bold style with race-ready performance.',
    color: '#005F73',
    icon: 'VN',
    logo: 'VAAN.png',
    founded: '2010',
  },
  {
    name: 'HERO LECTRO',
    desc: "India's leading electric bicycle brand powering the future of sustainable urban mobility.",
    color: '#007A33',
    icon: 'HL',
    logo: 'HERO LECTRO.png',
    founded: '2016',
  },
];

export default function BrandsShowcase() {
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
              <div className="group h-full p-8 rounded-[2rem] border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{ background: brand.color, opacity: 0.15 }} />
                
                <div className="flex items-start gap-5 relative z-10">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-lg shrink-0 shadow-xl relative overflow-hidden" style={{ background: brand.color }}>
                    {/* Initials fallback */}
                    {/* <div className="z-10 flex items-center justify-center w-full h-full">{brand.icon}</div> */}
                    {/* Brand logo (placed over initials). Put logos in `app/public/brands/` or `public/brands/` with the names below. If image fails, it will be hidden and initials remain visible. */}
                    {brand.logo && (
                      <img
                        src={brand.logo.startsWith('http') ? brand.logo : encodeURI(`/brands/${brand.logo}`)}
                        alt={`${brand.name} logo`}
                        className="absolute inset-0 m-auto w-16 h-16 object-contain z-20"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-white text-lg group-hover:text-[#E8320A] transition-colors duration-300">
                        {brand.name}
                      </h3>
                      <span className="text-white/30 text-xs font-medium tracking-wide uppercase">Est. {brand.founded}</span>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{brand.desc}</p>
                  </div>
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
