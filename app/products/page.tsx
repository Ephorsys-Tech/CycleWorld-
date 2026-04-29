// 'use client';

// import { useState, useEffect, Suspense } from 'react';
// import { useSearchParams } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Search, X, Bike, ArrowUpRight, MessageSquare, Zap, LayoutGrid } from 'lucide-react';

// const categories = [
//   { id: 'all', label: 'ALL COLLECTIONS', icon: LayoutGrid },
//   { id: 'mtb', label: 'TERRAIN MASTERS', icon: Zap },
//   { id: 'electric', label: 'ELECTRIC SERIES', icon: Zap },
//   { id: 'gear', label: 'URBAN GEAR', icon: Zap },
//   { id: 'kids', label: 'JUNIOR SERIES', icon: Zap },
// ];

// const products = [
//   { id: 1, name: 'Hero Sprint 24T', brand: 'Hero Cycles', category: 'gear', image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹7,500 – ₹9,000', specs: ['21 Speed', 'Alloy Frame'], tag: 'Heritage' },
//   { id: 2, name: 'Firefox Rocky 27.5', brand: 'Firefox Bikes', category: 'mtb', image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹18,000 – ₹22,000', specs: ['27 Speed', 'Hydraulic'], tag: 'Elite' },
//   { id: 3, name: 'Atlas Sting 20T', brand: 'Atlas Cycles', category: 'kids', image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹4,500 – ₹6,000', specs: ['Steel Frame', 'Safety'], tag: 'Junior' },
//   { id: 4, name: 'Avon E-Rush Electric', brand: 'Avon Cycles', category: 'electric', image: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹45,000 – ₹55,000', specs: ['250W Motor', '40km Range'], tag: 'Future' },
//   { id: 5, name: 'Hercules Roadeo 26T', brand: 'Hercules', category: 'gear', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹8,000 – ₹10,500', specs: ['18 Speed', 'Alloy'], tag: 'Pro' },
//   { id: 6, name: 'BSA Champ 16T', brand: 'BSA Cycles', category: 'kids', image: 'https://images.pexels.com/photos/3321598/pexels-photo-3321598.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹3,500 – ₹4,500', specs: ['Single Speed', 'Training'], tag: 'Junior' },
// ];

// function ProductsContent() {
//   const searchParams = useSearchParams();
//   const initialCategory = searchParams.get('category') || 'all';
//   const [category, setCategory] = useState(initialCategory);
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     const cat = searchParams.get('category') || 'all';
//     setCategory(cat);
//   }, [searchParams]);

//   const filtered = products.filter((p) => {
//     const matchCat = category === 'all' || p.category === category;
//     const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
//     return matchCat && matchSearch;
//   });

//   const handleEnquiry = (productName: string) => {
//     const msg = `Elite Concierge Request: I am interested in the ${productName} series.`;
//     window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
//   };

//   return (
//     <main className="bg-[#030303] min-h-screen text-white overflow-hidden pb-20">
//       {/* Varko Search & Header */}
//       <section className="relative pt-28 sm:pt-40 pb-16 sm:pb-20 overflow-hidden">
//         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E8320A]/10 rounded-full blur-[140px] pointer-events-none opacity-40 mix-blend-screen" />
        
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-12 mb-10 sm:mb-16">
//             <div className="max-w-3xl">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
//               >
//                 <Zap className="w-3 h-3 text-[#E8320A] fill-[#E8320A]" />
//                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Tech Catalogue</span>
//               </motion.div>
              
//               <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] animate-blur-clear">
//                 DISCOVER THE <br/> <span className="text-primary italic font-serif font-light">SPECTRUM</span>
//               </h1>
//             </div>
            
//             <div className="relative w-full lg:w-96 group">
//                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-primary transition-colors" />
//                <input
//                  type="text"
//                  placeholder="Search identifiers..."
//                  value={search}
//                  onChange={(e) => setSearch(e.target.value)}
//                  className="w-full pl-14 pr-12 py-5 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:outline-none focus:border-[#E8320A] focus:bg-white/[0.08] transition-all font-medium"
//                />
//                {search && (
//                  <button onClick={() => setSearch('')} className="absolute right-6 top-1/2 -translate-y-1/2">
//                    <X className="w-4 h-4 text-white/30 hover:text-white transition-colors" />
//                  </button>
//                )}
//             </div>
//           </div>

//           {/* Bento Filter Matrix */}
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
//              {categories.map((cat, i) => (
//                 <motion.button
//                   key={cat.id}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: i * 0.05 }}
//                   onClick={() => setCategory(cat.id)}
//                   className={`p-6 rounded-2xl border transition-all text-left group flex flex-col justify-between h-32 ${category === cat.id ? 'bg-[#E8320A] border-[#E8320A] text-white' : 'bg-white/5 border-white/10 hover:border-[#E8320A]/40 text-white'}`}
//                 >
//                    <cat.icon className={`w-5 h-5 ${category === cat.id ? 'text-background' : 'text-[#E8320A] opacity-40 group-hover:opacity-100'}`} />
//                    <span className="text-[10px] font-black tracking-widest leading-none">{cat.label}</span>
//                 </motion.button>
//              ))}
//           </div>
//         </div>
//       </section>

//       {/* Product Matrix */}
//       <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-12 min-h-[60vh]">
//         <div className="max-w-7xl mx-auto">
//           <AnimatePresence mode="popLayout">
//             {filtered.length === 0 ? (
//               <motion.div 
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className="text-center py-40 bg-white/[0.02] border-2 border-dashed border-white/5 rounded-[3rem]"
//               >
//                 <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
//                    <Bike className="w-8 h-8 text-white/20" />
//                 </div>
//                 <h3 className="text-3xl font-black uppercase mb-4">NO MATCHES DETECTED</h3>
//                 <p className="text-white/30 font-medium mb-10">Refine your search parameters or reset the matrix.</p>
//                 <button 
//                   onClick={() => { setSearch(''); setCategory('all'); }} 
//                   className="px-8 py-3 bg-white text-[#0D0D0D] text-[10px] font-black tracking-widest uppercase rounded-full hover:bg-[#E8320A] hover:text-white transition-colors"
//                 >
//                   RESET FILTERS
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.div 
//                 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//               >
//                 {filtered.map((product, i) => (
//                   <motion.div
//                     key={product.id}
//                     layout
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: i * 0.05 }}
//                     className="group"
//                   >
//                     <div className="glass-morphic rounded-[2.5rem] overflow-hidden magnetic-hover h-full p-4 flex flex-col">
//                       <div className="relative h-72 rounded-[2rem] overflow-hidden mb-8">
//                         <img
//                           src={product.image}
//                           alt={product.name}
//                           className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
//                         />
//                         {product.tag && (
//                            <div className="absolute top-6 left-6">
//                               <span className="px-4 py-1.5 rounded-full bg-white text-background text-[9px] font-black uppercase tracking-widest">
//                                 {product.tag}
//                               </span>
//                            </div>
//                         )}
//                         <div className="absolute bottom-6 left-6">
//                            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
//                               <span className="text-white font-black text-sm">{product.price}</span>
//                            </div>
//                         </div>
//                       </div>
                      
//                       <div className="px-4 pb-4 flex flex-col flex-grow">
//                         <span className="text-[#E8320A] text-[10px] font-black tracking-widest uppercase mb-3 block opacity-60">{product.brand}</span>
//                         <h3 className="text-3xl font-black tracking-tight mb-6 group-hover:text-primary transition-colors">{product.name}</h3>
                        
//                         <div className="flex flex-wrap gap-2 mb-10">
//                            {product.specs.map(s => (
//                               <span key={s} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-wider text-white/40">{s}</span>
//                            ))}
//                         </div>

//                         <button
//                           onClick={() => handleEnquiry(product.name)}
//                           className="w-full py-4 mt-auto rounded-2xl bg-white text-[#0D0D0D] hover:bg-[#E8320A] hover:text-white font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-3 transition-colors group/btn"
//                         >
//                            <MessageSquare className="w-4 h-4" />
//                            INITIATE INQUIRY
//                            <ArrowUpRight className="w-4 h-4 opacity-40 group-hover/btn:opacity-100 transition-opacity" />
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </section>

//       {/* Varko Bottom Section */}
//       <section className="py-24 px-6 lg:px-12 relative overflow-hidden">
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-white/10" />
//         <div className="max-w-4xl mx-auto text-center relative z-10">
//            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">BESPOKE <span className="text-primary italic font-serif font-light">SOLUTIONS</span></h2>
//            <p className="text-white/40 text-lg font-medium mb-12">Looking for a specific model or bulk acquisition? <br/> Connect with our global sourcing unit.</p>
//            <a
//              href="https://wa.me/919876543210"
//              className="inline-flex items-center gap-4 px-12 py-5 bg-white/5 border border-white/10 text-white font-black text-[10px] tracking-widest uppercase rounded-full hover:border-[#E8320A]/50 transition-all group"
//            >
//              ENGAGE SPECIALIST
//              <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
//            </a>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default function ProductsPage() {
//   return (
//     <Suspense fallback={
//        <div className="min-h-screen bg-[#030303] flex items-center justify-center">
//           <div className="w-10 h-10 border-2 border-white/5 border-t-[#E8320A] rounded-full animate-spin" />
//        </div>
//     }>
//       <ProductsContent />
//     </Suspense>
//   );
// }

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Bike, ArrowUpRight, MessageSquare, Zap, LayoutGrid } from 'lucide-react';

const categories = [
  { id: 'all', label: 'ALL COLLECTIONS', icon: LayoutGrid },
  { id: 'mtb', label: 'TERRAIN MASTERS', icon: Zap },
  { id: 'electric', label: 'ELECTRIC SERIES', icon: Zap },
  { id: 'gear', label: 'URBAN GEAR', icon: Zap },
  { id: 'kids', label: 'JUNIOR SERIES', icon: Zap },
];

const products = [
  { id: 1, name: 'Hero Sprint 24T', brand: 'Hero Cycles', category: 'gear', image: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹7,500 – ₹9,000', specs: ['21 Speed', 'Alloy Frame'], tag: 'Heritage' },
  { id: 2, name: 'Firefox Rocky 27.5', brand: 'Firefox Bikes', category: 'mtb', image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹18,000 – ₹22,000', specs: ['27 Speed', 'Hydraulic'], tag: 'Elite' },
  { id: 3, name: 'Atlas Sting 20T', brand: 'Atlas Cycles', category: 'kids', image: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹4,500 – ₹6,000', specs: ['Steel Frame', 'Safety'], tag: 'Junior' },
  { id: 4, name: 'Avon E-Rush Electric', brand: 'Avon Cycles', category: 'electric', image: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹45,000 – ₹55,000', specs: ['250W Motor', '40km Range'], tag: 'Future' },
  { id: 5, name: 'Hercules Roadeo 26T', brand: 'Hercules', category: 'gear', image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹8,000 – ₹10,500', specs: ['18 Speed', 'Alloy'], tag: 'Pro' },
  { id: 6, name: 'BSA Champ 16T', brand: 'BSA Cycles', category: 'kids', image: 'https://images.pexels.com/photos/3321598/pexels-photo-3321598.jpeg?auto=compress&cs=tinysrgb&w=600', price: '₹3,500 – ₹4,500', specs: ['Single Speed', 'Training'], tag: 'Junior' },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setCategory(cat);
  }, [searchParams]);

  const filtered = products.filter((p) => {
    const matchCat = category === 'all' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleEnquiry = (productName: string) => {
    const msg = `Elite Concierge Request: I am interested in the ${productName} series.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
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
          <div className="absolute inset-0 bg-[#030303]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-[#030303]/60" />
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
                DISCOVER THE <br/> <span className="text-primary italic font-serif font-light">SPECTRUM</span>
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
                      <div className="relative h-72 rounded-[2rem] overflow-hidden mb-8">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                        />
                        {product.tag && (
                           <div className="absolute top-6 left-6">
                              <span className="px-4 py-1.5 rounded-full bg-white text-background text-[9px] font-black uppercase tracking-widest">
                                {product.tag}
                              </span>
                           </div>
                        )}
                        <div className="absolute bottom-6 left-6">
                           <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                              <span className="text-white font-black text-sm">{product.price}</span>
                           </div>
                        </div>
                      </div>
                      
                      <div className="px-4 pb-4 flex flex-col flex-grow">
                        <span className="text-[#E8320A] text-[10px] font-black tracking-widest uppercase mb-3 block opacity-60">{product.brand}</span>
                        <h3 className="text-3xl font-black tracking-tight mb-6 group-hover:text-primary transition-colors">{product.name}</h3>
                        
                        <div className="flex flex-wrap gap-2 mb-10">
                           {product.specs.map(s => (
                              <span key={s} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-wider text-white/40">{s}</span>
                           ))}
                        </div>

                        <button
                          onClick={() => handleEnquiry(product.name)}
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
           <p className="text-white/40 text-lg font-medium mb-12">Looking for a specific model or bulk acquisition? <br/> Connect with our global sourcing unit.</p>
           <a
             href="https://wa.me/919876543210"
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