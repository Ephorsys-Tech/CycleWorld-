import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const categories = [
  {
    id: 'kids',
    label: 'Kids Cycles',
    image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '20+ Models',
    desc: 'Safe & colorful cycles for children aged 3–14',
  },
  {
    id: 'mtb',
    label: 'Mountain Bikes',
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '35+ Models',
    desc: 'Built for trails, hills, and rough terrain adventures',
  },
  {
    id: 'gear',
    label: 'Gear Cycles',
    image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '25+ Models',
    desc: 'Multi-speed cycles for smooth urban & highway rides',
  },
  {
    id: 'electric',
    label: 'Electric Cycles',
    image: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=800',
    count: '15+ Models',
    desc: 'Eco-friendly electric bikes for effortless commuting',
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ScrollReveal type="reveal-left">
            <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
              <span className="w-8 h-px bg-[#E8320A]" />
              Our Collection
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-[#0D0D0D] leading-tight">
              Find Your<br />Perfect Ride
            </h2>
          </ScrollReveal>
          <ScrollReveal type="reveal-right">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[#E8320A] font-bold text-sm hover:gap-3 transition-all duration-300"
            >
              View All Products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.id} delay={i * 100}>
              <Link href={`/products?category=${cat.id}`} className="block group">
                <div className="product-card rounded-2xl overflow-hidden bg-[#F5F5F0]">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      style={{ transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                    <div className="overlay" />
                    <div className="card-cta">
                      <span className="px-5 py-2.5 bg-[#E8320A] text-white text-sm font-bold rounded-full">
                        Explore
                      </span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-[#0D0D0D]/70 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                        {cat.count}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-[#0D0D0D] text-base mb-1 group-hover:text-[#E8320A] transition-colors duration-300">
                      {cat.label}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{cat.desc}</p>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
