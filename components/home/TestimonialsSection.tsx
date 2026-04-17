'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';

const testimonials = [
  {
    name: 'Rajesh Kumar Panda',
    location: 'Bhubaneswar, Odisha',
    rating: 5,
    text: 'Bought a Hero Duathlon for my son. The quality is exceptional and the staff helped us pick the perfect size. Delivery was on time and service was professional.',
    initials: 'RP',
    color: '#E8320A',
  },
  {
    name: 'Priya Nayak',
    location: 'Cuttack, Odisha',
    rating: 5,
    text: 'CycleElite has the best collection I\'ve seen anywhere in Odisha. Got a Firefox MTB at a great price. The team was super knowledgeable and helpful throughout.',
    initials: 'PN',
    color: '#0066CC',
  },
  {
    name: 'Suresh Mohapatra',
    location: 'Puri, Odisha',
    rating: 5,
    text: 'I purchased an electric cycle for my daily commute. The whole experience from enquiry to delivery was smooth. Highly recommend CycleElite to everyone in Odisha.',
    initials: 'SM',
    color: '#009933',
  },
  {
    name: 'Anita Dash',
    location: 'Rourkela, Odisha',
    rating: 5,
    text: 'Great variety, genuine products, and honest pricing. They helped me choose the right kids cycle for my daughter. She loves it! Will definitely come back.',
    initials: 'AD',
    color: '#8B0000',
  },
  {
    name: 'Bikram Singh',
    location: 'Sambalpur, Odisha',
    rating: 5,
    text: 'Best cycle store in the region. Atlas cycles are amazing and the distributor pricing here is far better than local shops. Trusted and reliable service.',
    initials: 'BS',
    color: '#CC4400',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const visible = [
    testimonials[(active - 1 + testimonials.length) % testimonials.length],
    testimonials[active],
    testimonials[(active + 1) % testimonials.length],
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-[#E8320A] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-8 h-px bg-[#E8320A]" />
            Testimonials
            <span className="w-8 h-px bg-[#E8320A]" />
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0D0D0D] leading-tight">
            What Our Customers Say
          </h2>
        </ScrollReveal>

        <div className="relative">
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {visible.map((t, i) => (
              <div
                key={t.name}
                className={`bg-white rounded-2xl p-8 transition-all duration-500 ${
                  i === 1
                    ? 'shadow-xl ring-2 ring-[#E8320A]/20 scale-105'
                    : 'shadow-sm opacity-60 scale-100'
                }`}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-[#0D0D0D] text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:hidden">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonials[active].rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-base leading-relaxed mb-6">&ldquo;{testimonials[active].text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-black shrink-0"
                  style={{ background: testimonials[active].color }}
                >
                  {testimonials[active].initials}
                </div>
                <div>
                  <div className="font-bold text-[#0D0D0D]">{testimonials[active].name}</div>
                  <div className="text-gray-400 text-sm">{testimonials[active].location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-[#0D0D0D]/15 flex items-center justify-center hover:border-[#E8320A] hover:bg-[#E8320A] hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-6 h-2 bg-[#E8320A]' : 'w-2 h-2 bg-[#0D0D0D]/20 hover:bg-[#0D0D0D]/40'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-[#0D0D0D]/15 flex items-center justify-center hover:border-[#E8320A] hover:bg-[#E8320A] hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
