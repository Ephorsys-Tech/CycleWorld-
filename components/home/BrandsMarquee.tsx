const brands = [
  { name: 'GIANT', tagline: 'World\'s Largest' },
  { name: 'BERGAMONT', tagline: 'German Precision' },
  { name: 'AVANTI', tagline: 'Premium Series' },
  { name: 'FIREFOX', tagline: 'Performance Rides' },
  { name: 'TI', tagline: 'Titanium Craft' },
  { name: 'VAAN', tagline: 'Speed & Style' },
  { name: 'HERO LECTRO', tagline: 'Electric Mobility' },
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