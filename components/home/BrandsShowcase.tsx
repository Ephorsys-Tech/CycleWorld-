import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const brands = [
  {
    name: 'Hero Cycles',
    desc: "India's largest bicycle manufacturer, known for quality and reliability.",
    color: '#E8320A',
    icon: 'H',
    founded: '1956',
  },
  {
    name: 'Atlas Cycles',
    desc: 'Heritage brand offering durable cycles for every age group.',
    color: '#0066CC',
    icon: 'A',
    founded: '1951',
  },
  {
    name: 'Avon Cycles',
    desc: 'Performance-focused cycles blending style with functionality.',
    color: '#009933',
    icon: 'AV',
    founded: '1945',
  },
  {
    name: 'Firefox Bikes',
    desc: 'Premium performance bikes for enthusiasts and professionals.',
    color: '#CC4400',
    icon: 'FF',
    founded: '2005',
  },
  {
    name: 'Hercules',
    desc: 'Robust cycles built for strength and long-distance rides.',
    color: '#1A1A1A',
    icon: 'HC',
    founded: '1949',
  },
  {
    name: 'BSA Cycles',
    desc: 'Classic British heritage brand with modern Indian craftsmanship.',
    color: '#8B0000',
    icon: 'BSA',
    founded: '1940',
  },
];

export default function BrandsShowcase() {
  return (
    <section className="py-20 lg:py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ScrollReveal type="reveal-left">
            <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
              <span className="w-8 h-px bg-[#E8320A]" />
              Our Partners
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight">
              Brands We<br />
              <span className="text-[#E8320A]">Deal With</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal type="reveal-right">
            <p className="text-white/50 text-base max-w-xs leading-relaxed">
              Authorised distributor for India&apos;s most trusted cycle brands since 2005.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {brands.map((brand, i) => (
            <ScrollReveal key={brand.name} delay={i * 80}>
              <div className="group p-6 rounded-2xl border border-white/8 hover:border-white/20 bg-white/3 hover:bg-white/6 transition-all duration-400 cursor-default">
                <div className="flex items-start gap-5">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0"
                    style={{ background: brand.color }}
                  >
                    {brand.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-white text-base group-hover:text-[#E8320A] transition-colors duration-300">
                        {brand.name}
                      </h3>
                      <span className="text-white/25 text-xs">Est. {brand.founded}</span>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{brand.desc}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-12">
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-white/20 text-white font-bold rounded-full hover:border-[#E8320A] hover:bg-[#E8320A] transition-all duration-300 hover:-translate-y-1"
          >
            Browse All Products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
