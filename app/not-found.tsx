import Link from 'next/link';
import { Bike } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#E8320A]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-md">
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center mb-8 shadow-xl shadow-[#E8320A]/5">
          <Bike className="w-10 h-10 text-[#E8320A]" />
        </div>

        <h1 className="text-7xl sm:text-8xl font-black text-white tracking-tighter leading-none mb-4 italic">
          404
        </h1>
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wide mb-6">
          ROUTE NOT FOUND
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-10">
          The trail you are looking for has been redirected or doesn't exist. Let's get you back on track.
        </p>

        <Link
          href="/"
          className="px-8 py-4 bg-[#E8320A] text-white font-bold text-xs tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300 shadow-lg shadow-[#E8320A]/20"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
