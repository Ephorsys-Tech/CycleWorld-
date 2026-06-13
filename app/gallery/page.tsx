
'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, X, ZoomIn, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

// ─── Data ────────────────────────────────────────────────────────────────────

type MediaItem = {
  id: number;
  brand: string;
  logo: string;
  type: 'photo' | 'video';
  src: string;
  thumb: string;
  title: string;
  subtitle: string;
};

const brands = [
  { name: 'GIANT', logo: 'giant.png' },
  { name: 'BERGAMONT', logo: 'BERGAMONT.png' },
  { name: 'AVANTI', logo: 'AVANTI.png' },
  { name: 'FIREFOX', logo: 'FIREFOX.png' },
  { name: 'TI', logo: 'TI.svg' },
  { name: 'VAAN', logo: 'VAAN.png' },
  { name: 'HERO LECTRO', logo: 'HERO LECTRO.png' },
];

const mediaItems: MediaItem[] = [
  {
    id: 1,
    brand: 'GIANT',
    logo: 'giant.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358676/1_zsuwmb.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/c7c315bc1b7af9cdcdcc69e4941222bbe5de3506.jpg',
    title: 'Giant Road Attack',
    subtitle: 'GIANT performance on the open road',
  },
  {
    id: 2,
    brand: 'GIANT',
    logo: 'giant.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/2_ktadga.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512/pplx_search_images/0bf0ee4c8fb7d6cb6d3c02db28e5a27eef6059a5.jpg',
    title: 'Giant City Pulse',
    subtitle: 'Urban ready from GIANT',
  },
  {
    id: 3,
    brand: 'GIANT',
    logo: 'giant.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/3_pa4tfi.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512/pplx_search_images/d336ae1c9396a64988941f54f9408cc82a495dd9.jpg',
    title: 'Giant All-Terrain',
    subtitle: 'Every path, GIANT confidence',
  },
  {
    id: 4,
    brand: 'BERGAMONT',
    logo: 'BERGAMONT.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/4_fbzjet.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/0f4740ac3b9dfcf80f8cca2d3d036059ff3dc7e0.jpg',
    title: 'Bergamont Trail Slope',
    subtitle: 'German engineering for the trail',
  },
  {
    id: 5,
    brand: 'BERGAMONT',
    logo: 'BERGAMONT.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/5_rlacid.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/ce50c2f8cd335108505c1f8e64937148577c64f5.jpg',
    title: 'Bergamont Urban Rider',
    subtitle: 'Precision-designed city mobility',
  },
  {
    id: 6,
    brand: 'AVANTI',
    logo: 'AVANTI.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/6_vnuhkw.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/c3053cbcd1ff1929b5c621637b9c70134837f0a3.jpg',
    title: 'Avanti Sprint Line',
    subtitle: 'Speed built for endurance',
  },
  {
    id: 7,
    brand: 'AVANTI',
    logo: 'AVANTI.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358674/7_frmbl0.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/f6c047f1dbe9ccc2f688ff8dfe9052dd8064c6e0.jpg',
    title: 'Avanti Apex Road',
    subtitle: 'Lightweight engineering for every ride',
  },
  {
    id: 8,
    brand: 'FIREFOX',
    logo: 'FIREFOX.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358674/8_yld03m.jpg',
    thumb: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/0c3f888c-bfe9-5d90-94d1-d031e210490e/67c7cbe5-4543-556e-9e09-7898c24bc9f1.jpg',
    title: 'Firefox Volt',
    subtitle: 'Performance rides for every trail',
  },
  {
    id: 9,
    brand: 'FIREFOX',
    logo: 'FIREFOX.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/9_ticxhz.jpg',
    thumb: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/b8c007a4-0cb2-5c18-9bd4-52d0196224dc/67c7cbe5-4543-556e-9e09-7898c24bc9f1.jpg',
    title: 'Firefox Mountain Pro',
    subtitle: 'Premium control on every ascent',
  },
  {
    id: 10,
    brand: 'TI',
    logo: 'TI.svg',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358675/10_u8m0d1.jpg',
    thumb: 'https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/c83707be-a79a-5032-9823-71c406646fae/aec8f940-3469-5597-816f-0dd903b3407c.jpg',
    title: 'TI Titanium Glide',
    subtitle: 'Feather-light strength and precision',
  },
  {
    id: 11,
    brand: 'TI',
    logo: 'TI.svg',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358674/11_vrc6eb.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512/pplx_search_images/4637ca2ee42b2aa8f1ac570d4eb30a0499b59fa1.jpg',
    title: 'TI Feather Race',
    subtitle: 'Precision titanium for speed',
  },
  {
    id: 12,
    brand: 'VAAN',
    logo: 'VAAN.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358674/12_uwxplj.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/c4022a76d1422f5cc815149ed664f0699fa7fd8f.jpg',
    title: 'VAAN Aero Flow',
    subtitle: 'Sleek race-inspired design',
  },
  {
    id: 13,
    brand: 'VAAN',
    logo: 'VAAN.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358674/13_dofrtt.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/d0de34719fd82a68381ffa19849b601c60b8695d.jpg',
    title: 'VAAN Track Stealth',
    subtitle: 'Designed for speed and style',
  },
  {
    id: 14,
    brand: 'HERO LECTRO',
    logo: 'HERO LECTRO.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358673/14_ucx21u.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/ed1e4b1e29f492a80571800eb848806c42a0e73c.jpg',
    title: 'Hero Lectro Metro Pulse',
    subtitle: 'Urban electric innovation',
  },
  {
    id: 15,
    brand: 'HERO LECTRO',
    logo: 'HERO LECTRO.png',
    type: 'photo',
    src: 'https://res.cloudinary.com/devrmpo2p/image/upload/v1779358673/16_wevnnn.jpg',
    thumb: 'https://pplx-res.cloudinary.com/image/upload/t_thumbnail_512_smart/pplx_search_images/eb82b3d63a15b67e028736541b4c47e741e0c13b.jpg',
    title: 'Hero Lectro E-Urban',
    subtitle: 'Electric motion meets premium comfort',
  },
];

const filters = ['ALL', 'GIANT', 'BERGAMONT', 'AVANTI', 'FIREFOX', 'TI', 'VAAN', 'HERO LECTRO'];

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
            {item.brand}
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
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 backdrop-blur border border-white/10 rounded-full px-3 py-1">
          <img src={`/brands/${item.logo}`} alt={`${item.brand} logo`} className="w-5 h-5 object-contain" />
          <span className="text-white text-[10px] font-bold uppercase tracking-widest">
            {item.brand}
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
    : mediaItems.filter((m) => m.brand === activeFilter);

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