'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function LoaderContent() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(false);

  useEffect(() => {
    // Check if this is the first load of the site
    const hasLoadedBefore = sessionStorage.getItem('hasLoadedBefore');
    
    if (!hasLoadedBefore) {
      // First time loading screen (2.5 seconds)
      sessionStorage.setItem('hasLoadedBefore', 'true');
      setIsFirstLoad(true);
      setIsLoading(true);
      
      const timer = setTimeout(() => {
        setIsLoading(false);
        setIsFirstLoad(false);
      }, 2500);
      
      return () => clearTimeout(timer);
    } else {
      // Page route change transitions (0.5 seconds, as requested)
      setIsFirstLoad(false);
      setIsLoading(true);
      
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const handleDismiss = () => {
    setIsFirstLoad(false);
    setIsLoading(false);
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="page-loader-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0D0D0D] text-white select-none"
        >
          {/* Background radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,50,10,0.08)_0%,transparent_70%)] pointer-events-none" />

          {isFirstLoad ? (
            // Premium Entrance Screen (first load)
            <div className="relative z-10 flex flex-col items-center gap-8 text-center max-w-md px-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-36 h-36 md:w-44 md:h-44 rounded-full p-[3px] bg-gradient-to-tr from-[#E8320A] to-white/10 shadow-[0_0_40px_rgba(232,50,10,0.15)] flex items-center justify-center bg-white"
              >
                {/* Rotating accent border */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                  className="absolute inset-0 border-t-2 border-r-2 border-[#E8320A] rounded-full"
                  style={{ margin: '-3px' }}
                />
                
                <div className="w-full h-full rounded-full overflow-hidden bg-white p-1 flex items-center justify-center">
                  <img
                    src="/mylogo.jpeg"
                    alt="CycleWorld Logo"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              </motion.div>

              <div className="flex flex-col gap-2">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl md:text-5xl font-black tracking-tight"
                >
                  CYCLE<span className="text-[#E8320A]">WORLD</span>
                </motion.h1>
                
                <motion.div
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 0.8 }}
                  transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-1"
                >
                  <span className="text-white/70 text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                    A Unit of MIR International Group
                  </span>
                  <span className="text-[#E8320A] text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase mt-1">
                    Your Cycle & E-Bike Source
                  </span>
                </motion.div>
              </div>

              {/* Progress bar indication */}
              <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden mt-2 relative">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#E8320A] to-transparent"
                />
              </div>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                onClick={handleDismiss}
                className="mt-4 px-8 py-3 bg-[#E8320A] hover:bg-white text-white hover:text-black font-bold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg shadow-[#E8320A]/20"
              >
                Enter Showroom
              </motion.button>
            </div>
          ) : (
            // Snappy Transition Screen (subsequent page changes)
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="relative w-24 h-24 rounded-full p-[2px] bg-white shadow-xl flex items-center justify-center">
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  className="absolute inset-0 border-t-2 border-l-2 border-[#E8320A] rounded-full"
                  style={{ margin: '-2px' }}
                />
                <img
                  src="/mylogo.jpeg"
                  alt="CycleWorld Logo"
                  className="w-full h-full object-contain rounded-full p-1"
                />
              </div>
              <div className="text-center">
                <span className="text-white/40 text-[9px] font-bold tracking-[0.3em] uppercase block mb-1">
                  Navigating
                </span>
                <span className="text-white text-sm font-black tracking-widest uppercase">
                  CYCLE<span className="text-[#E8320A]">WORLD</span>
                </span>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PageLoader() {
  return (
    <Suspense fallback={null}>
      <LoaderContent />
    </Suspense>
  );
}
