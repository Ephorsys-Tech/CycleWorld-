const brands = [
  { name: 'Hero Cycles', tagline: 'India\'s No.1' },
  { name: 'Atlas Cycles', tagline: 'Strength & Style' },
  { name: 'Avon Cycles', tagline: 'Built to Last' },
  { name: 'Firefox Bikes', tagline: 'Performance Series' },
  { name: 'Hercules', tagline: 'Power Rides' },
  { name: 'BSA Cycles', tagline: 'Classic Heritage' },
  { name: 'Kross', tagline: 'Premium MTB' },
  { name: 'Leader Cycles', tagline: 'Urban Commute' },
];

export default function BrandsMarquee() {
  const doubled = [...brands, ...brands];

  return (
    <section className="py-6 bg-[#0D0D0D] border-y border-white/5 overflow-hidden">
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((brand, i) => (
            <div key={i} className="flex items-center gap-3 px-10 text-white/80 shrink-0">
              <span className="text-[#E8320A] text-lg font-black tracking-tight">{brand.name}</span>
              <span className="text-white/20 text-sm">—</span>
              <span className="text-white/40 text-sm font-medium">{brand.tagline}</span>
              <span className="ml-6 w-1.5 h-1.5 rounded-full bg-[#E8320A]/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
