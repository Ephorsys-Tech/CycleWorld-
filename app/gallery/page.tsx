// 'use client';

// import { useState, useRef, useCallback } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Play, Pause, X, ZoomIn, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

// // ─── Data ────────────────────────────────────────────────────────────────────

// type MediaItem = {
//   id: number;
//   type: 'photo' | 'video';
//   src: string;
//   thumb: string;
//   title: string;
//   subtitle: string;
//   tag: string;
// };

// const mediaItems: MediaItem[] = [
//   {
//     id: 1,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Trail Blazer',
//     subtitle: 'Firefox Rocky 27.5 — Mountain Series',
//     tag: 'MTB',
//   },
//   {
//     id: 2,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Urban Pulse',
//     subtitle: 'Hero Sprint 24T — City Edition',
//     tag: 'Urban',
//   },
//   {
//     id: 3,
//     type: 'video',
//     src: 'https://www.w3schools.com/html/mov_bbb.mp4',
//     thumb: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Electric Rush',
//     subtitle: 'Avon E-Rush — Electric Series',
//     tag: 'Electric',
//   },
//   {
//     id: 4,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Road King',
//     subtitle: 'Hercules Roadeo 26T — Pro',
//     tag: 'Road',
//   },
//   {
//     id: 5,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Junior League',
//     subtitle: 'Atlas Sting 20T — Kids Series',
//     tag: 'Junior',
//   },
//   {
//     id: 6,
//     type: 'video',
//     src: 'https://www.w3schools.com/html/movie.mp4',
//     thumb: 'https://images.pexels.com/photos/3321598/pexels-photo-3321598.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'First Ride',
//     subtitle: 'BSA Champ 16T — Beginner',
//     tag: 'Junior',
//   },
//   {
//     id: 7,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Sprint Mode',
//     subtitle: 'Hero Sprint — Heritage Collection',
//     tag: 'Heritage',
//   },
//   {
//     id: 8,
//     type: 'photo',
//     src: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=1200',
//     thumb: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Volt Horizon',
//     subtitle: 'E-Series — Future Forward',
//     tag: 'Electric',
//   },
// ];

// const filters = ['ALL', 'MTB', 'Urban', 'Electric', 'Road', 'Junior', 'Heritage'];

// // ─── Lightbox ─────────────────────────────────────────────────────────────────

// function Lightbox({
//   item,
//   items,
//   onClose,
//   onPrev,
//   onNext,
// }: {
//   item: MediaItem;
//   items: MediaItem[];
//   onClose: () => void;
//   onPrev: () => void;
//   onNext: () => void;
// }) {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const [playing, setPlaying] = useState(false);
//   const [muted, setMuted] = useState(false);

//   const togglePlay = () => {
//     if (!videoRef.current) return;
//     if (playing) {
//       videoRef.current.pause();
//       setPlaying(false);
//     } else {
//       videoRef.current.play();
//       setPlaying(true);
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.25 }}
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
//       onClick={onClose}
//     >
//       {/* Close */}
//       <button
//         onClick={onClose}
//         className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
//       >
//         <X className="w-5 h-5" />
//       </button>

//       {/* Prev */}
//       <button
//         onClick={(e) => { e.stopPropagation(); onPrev(); }}
//         className="absolute left-3 md:left-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
//       >
//         <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
//       </button>

//       {/* Next */}
//       <button
//         onClick={(e) => { e.stopPropagation(); onNext(); }}
//         className="absolute right-3 md:right-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
//       >
//         <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
//       </button>

//       {/* Media */}
//       <motion.div
//         key={item.id}
//         initial={{ scale: 0.95, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.95, opacity: 0 }}
//         transition={{ duration: 0.2 }}
//         className="relative max-w-5xl w-full mx-12 md:mx-20"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {item.type === 'photo' ? (
//           <img
//             src={item.src}
//             alt={item.title}
//             className="w-full max-h-[75vh] object-contain rounded-2xl"
//           />
//         ) : (
//           <div className="relative rounded-2xl overflow-hidden bg-black">
//             <video
//               ref={videoRef}
//               src={item.src}
//               muted={muted}
//               className="w-full max-h-[75vh] object-contain"
//               onEnded={() => setPlaying(false)}
//             />
//             {/* Video controls */}
//             <div className="absolute bottom-4 left-4 flex gap-3">
//               <button
//                 onClick={togglePlay}
//                 className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
//               >
//                 {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
//               </button>
//               <button
//                 onClick={() => setMuted((m) => !m)}
//                 className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
//               >
//                 {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Caption */}
//         <div className="mt-5 flex items-start justify-between gap-4">
//           <div>
//             <p className="text-white font-bold text-lg leading-tight">{item.title}</p>
//             <p className="text-white/50 text-sm mt-1">{item.subtitle}</p>
//           </div>
//           <span className="shrink-0 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/70 text-xs font-semibold uppercase tracking-wider">
//             {item.tag}
//           </span>
//         </div>

//         {/* Dots */}
//         <div className="flex items-center justify-center gap-2 mt-6">
//           {items.map((it) => (
//             <div
//               key={it.id}
//               className={`h-1.5 rounded-full transition-all duration-300 ${it.id === item.id ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
//             />
//           ))}
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// // ─── Gallery Card ─────────────────────────────────────────────────────────────

// function GalleryCard({
//   item,
//   index,
//   onClick,
// }: {
//   item: MediaItem;
//   index: number;
//   onClick: () => void;
// }) {
//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 24 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.35, delay: index * 0.04 }}
//       className="group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-900"
//       onClick={onClick}
//     >
//       {/* Thumbnail */}
//       <div className="relative overflow-hidden aspect-[4/3]">
//         <img
//           src={item.thumb}
//           alt={item.title}
//           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//           loading="lazy"
//         />

//         {/* Overlay on hover */}
//         <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />

//         {/* Video badge */}
//         {item.type === 'video' && (
//           <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg">
//             <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
//           </div>
//         )}

//         {/* Zoom icon on hover */}
//         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//           <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
//             <ZoomIn className="w-5 h-5 text-white" />
//           </div>
//         </div>

//         {/* Tag */}
//         <div className="absolute top-3 left-3">
//           <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
//             {item.tag}
//           </span>
//         </div>
//       </div>

//       {/* Info */}
//       <div className="p-4">
//         <p className="text-white font-semibold text-sm leading-snug">{item.title}</p>
//         <p className="text-white/40 text-xs mt-1 truncate">{item.subtitle}</p>
//       </div>
//     </motion.div>
//   );
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────

// export default function GalleryPage() {
//   const [activeFilter, setActiveFilter] = useState('ALL');
//   const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

//   const filtered = activeFilter === 'ALL'
//     ? mediaItems
//     : mediaItems.filter((m) => m.tag === activeFilter);

//   const openLightbox = useCallback((item: MediaItem) => {
//     const idx = filtered.findIndex((m) => m.id === item.id);
//     setLightboxIndex(idx);
//   }, [filtered]);

//   const closeLightbox = () => setLightboxIndex(null);

//   const goPrev = () => setLightboxIndex((i) =>
//     i === null ? null : (i - 1 + filtered.length) % filtered.length
//   );
//   const goNext = () => setLightboxIndex((i) =>
//     i === null ? null : (i + 1) % filtered.length
//   );

//   // Keyboard support
//   const handleKey = useCallback((e: React.KeyboardEvent) => {
//     if (lightboxIndex === null) return;
//     if (e.key === 'ArrowLeft') goPrev();
//     if (e.key === 'ArrowRight') goNext();
//     if (e.key === 'Escape') closeLightbox();
//   }, [lightboxIndex]);

//   const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

//   return (
//     <main
//       className="bg-[#030303] min-h-screen text-white pb-24"
//       onKeyDown={handleKey}
//       tabIndex={-1}
//     >
//       {/* ── Header ── */}
//       <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
//         <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#E8320A]/10 rounded-full blur-[120px] pointer-events-none" />

//         <div className="relative z-10 max-w-7xl mx-auto">
//           {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
//           >
//             <span className="w-1.5 h-1.5 rounded-full bg-[#E8320A] animate-pulse" />
//             <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Media Gallery</span>
//           </motion.div>

//           {/* Title */}
//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.08 }}
//             className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6"
//           >
//             RIDE IN <br />
//             <span className="block text-[#E8320A] italic font-serif font-light pb-2 overflow-visible">
//               FOCUS
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.15 }}
//             className="text-white/40 text-base sm:text-lg font-medium max-w-xl"
//           >
//             Explore our photo and video collection across every terrain and series.
//           </motion.p>
//         </div>
//       </section>

//       {/* ── Filters ── */}
//       <section className="px-4 sm:px-6 lg:px-12 mb-12">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex flex-wrap gap-2 sm:gap-3">
//             {filters.map((f) => (
//               <button
//                 key={f}
//                 onClick={() => setActiveFilter(f)}
//                 className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border transition-all duration-200 ${activeFilter === f
//                     ? 'bg-white text-black border-white'
//                     : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
//                   }`}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Stats bar ── */}
//       <section className="px-4 sm:px-6 lg:px-12 mb-8">
//         <div className="max-w-7xl mx-auto flex items-center gap-2">
//           <span className="text-white/30 text-sm font-medium">
//             {filtered.length} item{filtered.length !== 1 ? 's' : ''}
//           </span>
//           <span className="text-white/10">·</span>
//           <span className="text-white/30 text-sm">
//             {filtered.filter((m) => m.type === 'photo').length} photos
//           </span>
//           <span className="text-white/10">·</span>
//           <span className="text-white/30 text-sm">
//             {filtered.filter((m) => m.type === 'video').length} videos
//           </span>
//         </div>
//       </section>

//       {/* ── Grid ── */}
//       <section className="px-4 sm:px-6 lg:px-12">
//         <div className="max-w-7xl mx-auto">
//           <AnimatePresence mode="popLayout">
//             {filtered.length === 0 ? (
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 className="text-center py-32 border border-dashed border-white/10 rounded-3xl"
//               >
//                 <p className="text-white/30 text-lg font-medium">No items in this category.</p>
//                 <button
//                   onClick={() => setActiveFilter('ALL')}
//                   className="mt-6 px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#E8320A] hover:text-white transition-colors"
//                 >
//                   Show All
//                 </button>
//               </motion.div>
//             ) : (
//               <motion.div
//                 layout
//                 className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
//               >
//                 {filtered.map((item, i) => (
//                   <GalleryCard
//                     key={item.id}
//                     item={item}
//                     index={i}
//                     onClick={() => openLightbox(item)}
//                   />
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </section>

//       {/* ── Lightbox ── */}
//       <AnimatePresence>
//         {currentItem && (
//           <Lightbox
//             item={currentItem}
//             items={filtered}
//             onClose={closeLightbox}
//             onPrev={goPrev}
//             onNext={goNext}
//           />
//         )}
//       </AnimatePresence>
//     </main>
//   );
// }
'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, X, ZoomIn, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

type MediaItem = {
  id: number;
  type: 'photo' | 'video';
  src: string;
  thumb: string;
  title: string;
  subtitle: string;
  tag: string;
};

const mediaItems: MediaItem[] = [
  {
    id: 1,
    type: 'photo',
    src: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Trail Blazer',
    subtitle: 'Firefox Rocky 27.5 — Mountain Series',
    tag: 'MTB',
  },
  {
    id: 2,
    type: 'photo',
    src: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Urban Pulse',
    subtitle: 'Hero Sprint 24T — City Edition',
    tag: 'Urban',
  },
  {
    id: 3,
    type: 'video',
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumb: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Electric Rush',
    subtitle: 'Avon E-Rush — Electric Series',
    tag: 'Electric',
  },
  {
    id: 4,
    type: 'photo',
    src: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Road King',
    subtitle: 'Hercules Roadeo 26T — Pro',
    tag: 'Road',
  },
  {
    id: 5,
    type: 'photo',
    src: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/1149601/pexels-photo-1149601.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Junior League',
    subtitle: 'Atlas Sting 20T — Kids Series',
    tag: 'Junior',
  },
  {
    id: 6,
    type: 'video',
    src: 'https://www.w3schools.com/html/movie.mp4',
    thumb: 'https://images.pexels.com/photos/3321598/pexels-photo-3321598.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'First Ride',
    subtitle: 'BSA Champ 16T — Beginner',
    tag: 'Junior',
  },
  {
    id: 7,
    type: 'photo',
    src: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Sprint Mode',
    subtitle: 'Hero Sprint — Heritage Collection',
    tag: 'Heritage',
  },
  {
    id: 8,
    type: 'photo',
    src: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=1200',
    thumb: 'https://images.pexels.com/photos/3022341/pexels-photo-3022341.jpeg?auto=compress&cs=tinysrgb&w=600',
    title: 'Volt Horizon',
    subtitle: 'E-Series — Future Forward',
    tag: 'Electric',
  },
];

const filters = ['ALL', 'MTB', 'Urban', 'Electric', 'Road', 'Junior', 'Heritage'];

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({
  item,
  items,
  onClose,
  onPrev,
  onNext,
}: {
  item: MediaItem;
  items: MediaItem[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-3 md:left-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-3 md:right-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <motion.div
        key={item.id}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative max-w-5xl w-full mx-12 md:mx-20"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === 'photo' ? (
          <img src={item.src} alt={item.title} className="w-full max-h-[75vh] object-contain rounded-2xl" />
        ) : (
          <div className="relative rounded-2xl overflow-hidden bg-black">
            <video
              ref={videoRef}
              src={item.src}
              muted={muted}
              className="w-full max-h-[75vh] object-contain"
              onEnded={() => setPlaying(false)}
            />
            <div className="absolute bottom-4 left-4 flex gap-3">
              <button onClick={togglePlay} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button onClick={() => setMuted((m) => !m)} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg leading-tight">{item.title}</p>
            <p className="text-white/50 text-sm mt-1">{item.subtitle}</p>
          </div>
          <span className="shrink-0 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/70 text-xs font-semibold uppercase tracking-wider">
            {item.tag}
          </span>
        </div>
        <div className="flex items-center justify-center gap-2 mt-6">
          {items.map((it) => (
            <div key={it.id} className={`h-1.5 rounded-full transition-all duration-300 ${it.id === item.id ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Gallery Card ─────────────────────────────────────────────────────────────

function GalleryCard({ item, index, onClick }: { item: MediaItem; index: number; onClick: () => void; }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-900"
      onClick={onClick}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img src={item.thumb} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
        {item.type === 'video' && (
          <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg">
            <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
            <ZoomIn className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
            {item.tag}
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-white font-semibold text-sm leading-snug">{item.title}</p>
        <p className="text-white/40 text-xs mt-1 truncate">{item.subtitle}</p>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'ALL'
    ? mediaItems
    : mediaItems.filter((m) => m.tag === activeFilter);

  const openLightbox = useCallback((item: MediaItem) => {
    const idx = filtered.findIndex((m) => m.id === item.id);
    setLightboxIndex(idx);
  }, [filtered]);

  const closeLightbox = () => setLightboxIndex(null);
  const goPrev = () => setLightboxIndex((i) => i === null ? null : (i - 1 + filtered.length) % filtered.length);
  const goNext = () => setLightboxIndex((i) => i === null ? null : (i + 1) % filtered.length);

  const handleKey = useCallback((e: React.KeyboardEvent) => {
    if (lightboxIndex === null) return;
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'Escape') closeLightbox();
  }, [lightboxIndex]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <main
      className="bg-[#030303] min-h-screen text-white pb-24"
      onKeyDown={handleKey}
      tabIndex={-1}
    >

      {/* ── Header ── */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 lg:px-12 overflow-hidden">

        {/* ✅ ONLY CHANGE: Background image added */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#030303]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-[#030303]/50" />
        </div>

        {/* unchanged glow */}
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#E8320A]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8320A] animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Media Gallery</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6"
          >
            RIDE IN <br />
            <span className="block text-[#E8320A] italic font-serif font-light pb-2 overflow-visible">
              FOCUS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-white/40 text-base sm:text-lg font-medium max-w-xl"
          >
            Explore our photo and video collection across every terrain and series.
          </motion.p>
        </div>
      </section>

      {/* ── Filters — unchanged ── */}
      <section className="px-4 sm:px-6 lg:px-12 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border transition-all duration-200 ${activeFilter === f
                    ? 'bg-white text-black border-white'
                    : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats bar — unchanged ── */}
      <section className="px-4 sm:px-6 lg:px-12 mb-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <span className="text-white/30 text-sm font-medium">
            {filtered.length} item{filtered.length !== 1 ? 's' : ''}
          </span>
          <span className="text-white/10">·</span>
          <span className="text-white/30 text-sm">
            {filtered.filter((m) => m.type === 'photo').length} photos
          </span>
          <span className="text-white/10">·</span>
          <span className="text-white/30 text-sm">
            {filtered.filter((m) => m.type === 'video').length} videos
          </span>
        </div>
      </section>

      {/* ── Grid — unchanged ── */}
      <section className="px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-32 border border-dashed border-white/10 rounded-3xl"
              >
                <p className="text-white/30 text-lg font-medium">No items in this category.</p>
                <button
                  onClick={() => setActiveFilter('ALL')}
                  className="mt-6 px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#E8320A] hover:text-white transition-colors"
                >
                  Show All
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
              >
                {filtered.map((item, i) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    index={i}
                    onClick={() => openLightbox(item)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Lightbox — unchanged ── */}
      <AnimatePresence>
        {currentItem && (
          <Lightbox
            item={currentItem}
            items={filtered}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </main>
  );
}