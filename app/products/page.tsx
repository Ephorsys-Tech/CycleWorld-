

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Bike, ArrowUpRight, MessageSquare, Zap, LayoutGrid } from 'lucide-react';

const categories = [
  { id: 'all', label: 'ALL COLLECTIONS', icon: LayoutGrid },
  { id: 'indian', label: 'INDIAN CLASSICS', icon: Zap },
  { id: 'hercules', label: 'HERCULES & CO.', icon: Zap },
  { id: 'electric', label: 'ELECTRIC MOBILITY', icon: Zap },
  { id: 'parts', label: 'PARTS & ACCESSORIES', icon: Zap },
];

const products = [
  // Indian
  { id: 1, brand: 'Firefox', category: 'indian', logo: 'fire.png', specs: ['Premium Ride', 'Urban performance'], tag: 'Indian', image: 'Firefox-cycle.webp' },
  { id: 2, brand: 'Taronto', category: 'indian', logo: 'TORNATO.png', specs: ['Sleek & Stylish', 'Fitness focused'], tag: 'Indian', image: 'Toronto-cycle.png' },
  { id: 3, brand: 'Norway', category: 'indian', logo: 'norway.png', specs: ['Rugged build', 'All-terrain comfort'], tag: 'Indian', image: 'Narway-cycle.png' },
  { id: 5, brand: 'TI Cycles', category: 'indian', logo: 'TI.svg', specs: ['Murugappa Group', 'Trusted heritage'], tag: 'Indian', image: 'ti-cycle.png' },
  // Hercules Group
  { id: 6, brand: 'Hercules', category: 'hercules', logo: 'hercules.png', specs: ['Built tough', 'Legendary strength'], tag: 'Classic',image:'Hercules.png' },
  { id: 7, brand: 'Mach City', category: 'hercules', logo: 'machcity.png', specs: ['Lightweight alloy', 'Rediscover city riding'], tag: 'Classic',image:'MachCity.png' },
  { id: 8, brand: 'Kaya', category: 'hercules', logo: 'Caya-Font-White.webp', specs: ['Comfort geometry', 'Eco healthy lifestyle'], tag: 'Classic', darkBg: true,image:'CAYA.png' },
  // Electric
  { id: 9, brand: 'Hero Lectro', category: 'electric', logo: 'HERO LECTRO.png', specs: ['Pedal assist', 'Lithium battery'], tag: 'Electric', image: 'hero-lectro-cycle.webp' },
  { id: 10, brand: 'Vaan', category: 'electric', logo: 'VAAN.png', specs: ['Aerodynamic style', 'Premium smart commuter'], tag: 'Electric' },
  // Parts

];


function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const handleCardClick = (productId: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const handleImageError = (brandName: string) => {
    setFailedLogos((prev) => ({ ...prev, [brandName]: true }));
  };

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setCategory(cat);
  }, [searchParams]);

  const filtered = products.filter((p) => {
    const matchCat = category === 'all' || p.category === category;
    const matchSearch = p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleEnquiry = (productBrand: string) => {
    const msg = `Elite Concierge Request: I am interested in the ${productBrand} brand offering.`;
    window.open(`https://wa.me/917846912697?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <main className="bg-[#030303] min-h-screen text-white overflow-hidden pb-20">

      {/* ── Hero / Search Header ── */}
      <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-20 overflow-hidden">

        {/* ✅ ONLY CHANGE: Background image added */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#030303]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/20 to-transparent" />
        </div>

        {/* unchanged glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E8320A]/10 rounded-full blur-[140px] pointer-events-none opacity-40 mix-blend-screen" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-12 mb-10 sm:mb-16">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
              >
                <Zap className="w-3 h-3 text-[#E8320A] fill-[#E8320A]" />
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Tech Catalogue</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] animate-blur-clear">
                DISCOVER THE <br /> <span className="text-primary italic font-serif font-light">SPECTRUM</span>
              </h1>
            </div>

            <div className="relative w-full lg:w-96 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search identifiers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-14 pr-12 py-5 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:border-[#E8320A] focus:bg-white/[0.08] transition-all font-medium"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-6 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-white/30 hover:text-white transition-colors" />
                </button>
              )}
            </div>
          </div>

          {/* Bento Filter Matrix — unchanged */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setCategory(cat.id)}
                className={`p-6 rounded-2xl border transition-all text-left group flex flex-col justify-between h-32 ${category === cat.id ? 'bg-[#E8320A] border-[#E8320A] text-white' : 'bg-white/5 border-white/10 hover:border-[#E8320A]/40 text-white'}`}
              >
                <cat.icon className={`w-5 h-5 ${category === cat.id ? 'text-background' : 'text-[#E8320A] opacity-40 group-hover:opacity-100'}`} />
                <span className="text-[10px] font-black tracking-widest leading-none">{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Matrix — unchanged */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-12 min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-40 bg-white/[0.02] border-2 border-dashed border-white/5 rounded-[3rem]"
              >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
                  <Bike className="w-8 h-8 text-white/20" />
                </div>
                <h3 className="text-3xl font-black uppercase mb-4">NO MATCHES DETECTED</h3>
                <p className="text-white/30 font-medium mb-10">Refine your search parameters or reset the matrix.</p>
                <button
                  onClick={() => { setSearch(''); setCategory('all'); }}
                  className="px-8 py-3 bg-white text-[#0D0D0D] text-[10px] font-black tracking-widest uppercase rounded-full hover:bg-[#E8320A] hover:text-white transition-colors"
                >
                  RESET FILTERS
                </button>
              </motion.div>
            ) : (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group"
                  >
                    <div className="glass-morphic rounded-[2.5rem] overflow-hidden magnetic-hover h-full p-4 flex flex-col">
                      <div
                        onClick={() => handleCardClick(product.id)}
                        className="relative h-72 rounded-[2rem] overflow-hidden mb-8 flex items-center justify-center border border-white/20 shadow-lg cursor-pointer bg-white"
                      >
                        {/* 1. Cycle Image Layer (Default view) */}
                        <img
                          src={
                            product.image
                              ? `/product/${product.image}`
                              : product.category === 'parts'
                                ? 'https://images.pexels.com/photos/5445437/pexels-photo-5445437.jpeg?auto=compress&cs=tinysrgb&w=600'
                                : 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600'
                          }
                          alt={`${product.brand} cycle`}
                          className={`absolute inset-0 w-full h-full object-contain p-6 bg-white transition-all duration-500 z-10 ${flippedCards[product.id]
                            ? 'opacity-0 scale-95 pointer-events-none'
                            : 'opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-95'
                            }`}
                        />

                        {/* 2. Logo Layer (Hover / Tap view) */}
                        <div
                          className={`absolute inset-0 flex items-center justify-center p-8 transition-all duration-500 z-20 ${flippedCards[product.id]
                            ? 'opacity-100 scale-100 pointer-events-auto'
                            : 'opacity-0 scale-105 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto'
                            }`}
                          style={{
                            backgroundColor: product.darkBg ? 'rgba(20, 20, 20, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                          }}
                        >
                          {product.logo && !failedLogos[product.brand] ? (
                            <img
                              src={`/brands/${product.logo}`}
                              alt={`${product.brand} logo`}
                              className={`max-h-36 max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-105 ${product.darkBg ? '' : 'mix-blend-multiply'
                                }`}
                              onError={() => handleImageError(product.brand)}
                            />
                          ) : (
                            <div
                              className="relative uppercase tracking-[0.2em] text-base font-black text-center px-4 transition-colors duration-300"
                              style={{ color: product.darkBg ? '#ffffff' : '#030303' }}
                            >
                              {product.brand}
                            </div>
                          )}
                        </div>

                        {/* Tag */}
                        {product.tag && (
                          <div className="absolute top-6 left-6 z-30 pointer-events-none">
                            <span className="px-4 py-1.5 rounded-full bg-[#0D0D0D]/90 border border-white/10 text-white text-[9px] font-black uppercase tracking-widest backdrop-blur-md">
                              {product.tag}
                            </span>
                          </div>
                        )}

                        {/* Responsive Tap Hint (visible on touch devices) */}
                        <div className="absolute bottom-4 right-6 z-30 pointer-events-none opacity-40 group-hover:opacity-0 transition-opacity duration-300 sm:hidden">
                          <span className="text-[8px] font-bold tracking-widest text-[#E8320A] uppercase bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
                            Tap to reveal logo
                          </span>
                        </div>
                      </div>

                      <div className="px-4 pb-4 flex flex-col flex-grow">
                        <span className="text-[#E8320A] text-[10px] font-black tracking-widest uppercase mb-3 block opacity-60">{product.tag}</span>
                        <h3 className="text-3xl font-black tracking-tight mb-6 group-hover:text-primary transition-colors">{product.brand}</h3>

                        <div className="flex flex-wrap gap-2 mb-10">
                          {product.specs.map(s => (
                            <span key={s} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-wider text-white/40">{s}</span>
                          ))}
                        </div>

                        <button
                          onClick={() => handleEnquiry(product.brand)}
                          className="w-full py-4 mt-auto rounded-2xl bg-white text-[#0D0D0D] hover:bg-[#E8320A] hover:text-white font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 transition-colors group/btn"
                        >
                          <MessageSquare className="w-4 h-4" />
                          INITIATE INQUIRY
                          <ArrowUpRight className="w-4 h-4 opacity-40 group-hover/btn:opacity-100 transition-opacity" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Varko Bottom Section — unchanged */}
      <section className="py-24 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-white/10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">BESPOKE <span className="text-primary italic font-serif font-light">SOLUTIONS</span></h2>
          <p className="text-white/40 text-lg font-medium mb-12">Looking for a specific model or bulk acquisition? <br /> Connect with our global sourcing unit.</p>
          <a
            href="https://wa.me/917846912697"
            className="inline-flex items-center gap-4 px-12 py-5 bg-white/5 border border-white/10 text-white font-black text-[10px] tracking-widest uppercase rounded-full hover:border-[#E8320A]/50 transition-all group"
          >
            ENGAGE SPECIALIST
            <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </section>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#030303] flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-white/5 border-t-[#E8320A] rounded-full animate-spin" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}