import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Magnetic from '@/components/shared/Magnetic';

const brands = [
  // Indian
  {
    name: 'Firefox',
    category: 'Indian',
    desc: 'Premium performance bikes designed for enthusiasts and professional riders. Premium ride, urban performance.',
    color: '#CC4400',
    icon: 'FF',
    logo: 'FIREFOX.png',
    founded: '2005',
  },
  {
    name: 'Taronto',
    category: 'Indian',
    desc: 'Sleek and stylish cycles designed for urban commuting, fitness, and recreational road riding.',
    color: '#1A365D',
    icon: 'TR',
    logo: 'taronto.png',
    founded: '2012',
  },
  {
    name: 'Norway',
    category: 'Indian',
    desc: 'Robust builds and comfortable geometry designed for both city paths and rugged trails.',
    color: '#2D3748',
    icon: 'NW',
    logo: 'norway.png',
    founded: '2015',
  },
  {
    name: 'Indian',
    category: 'Indian',
    desc: 'Timeless Indian bicycle heritage built with modern components for reliability and daily utility.',
    color: '#7B341E',
    icon: 'IN',
    logo: 'indian.png',
    founded: '1998',
  },
  {
    name: 'TI Cycles',
    category: 'Indian',
    desc: 'TI Cycles from Murugappa Group, delivering heritage, quality and reliability for generations across India.',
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
    logo: 'kaya.png',
    founded: '2021',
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
  // Parts
  {
    name: 'Pro Bike',
    category: 'Parts & Gear',
    desc: 'High-performance cycle accessories and premium parts designed for professional standards.',
    color: '#4A5568',
    icon: 'PB',
    logo: 'probike.png',
    founded: '2010',
  },
  {
    name: 'Syncross',
    category: 'Parts & Gear',
    desc: 'Precision-engineered bicycle parts, components, and accessories trusted by elite riders globally.',
    color: '#742A2A',
    icon: 'SC',
    logo: 'syncross.png',
    founded: '1986',
  },
  {
    name: 'Vannum',
    category: 'Parts & Gear',
    desc: 'Premium components and parts built for endurance, speed, and safety.',
    color: '#2C5282',
    icon: 'VN',
    logo: 'vannum.png',
    founded: '2018',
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
                      <span className="text-white/30 text-[10px] font-medium tracking-wide uppercase">Est. {brand.founded}</span>
                    </div>
                    <div className="mb-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-black text-[#E8320A] uppercase tracking-wider">
                        {brand.category}
                      </span>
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
