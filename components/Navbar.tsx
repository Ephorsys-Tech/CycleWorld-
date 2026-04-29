// 'use client';

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { Menu, X, Bike } from 'lucide-react';

// const links = [
//   { href: '/', label: 'Home' },
//   { href: '/about', label: 'About Us' },
//   { href: '/products', label: 'Products' },
//   { href: '/gallery', label: 'Gallery' },
//   { href: '/reach-us', label: 'Reach Us' },
//   { href: '/contact', label: 'Contact' }

// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 40);
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     setMenuOpen(false);
//   }, [pathname]);

//   const isHome = pathname === '/';

//   return (
//     <>
//       <nav
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || !isHome
//             ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
//             : 'bg-transparent'
//           }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 sm:h-18 py-3 sm:py-4">
//             <Link href="/" className="flex items-center gap-3 group">
//               <div className="w-10 h-10 bg-[#E8320A] rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300">
//                 <Bike className="w-5 h-5 text-white" />
//               </div>
//               <div className="flex flex-col leading-none">
//                 <span
//                   className={`font-black text-lg tracking-tight transition-colors duration-300 ${scrolled || !isHome ? 'text-[#0D0D0D]' : 'text-white'
//                     }`}
//                 >
//                   Cycle World
//                 </span>
//                 <span
//                   className={`text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 ${scrolled || !isHome ? 'text-gray-500' : 'text-white/60'
//                     }`}
//                 >
//                   Trusted Distributor
//                 </span>
//               </div>
//             </Link>

//             <div className="hidden lg:flex items-center gap-8">
//               {links.map((link) => (
//                 <Link
//                   key={link.href}
//                   href={link.href}
//                   className={`nav-link text-sm transition-colors duration-300 ${scrolled || !isHome ? 'text-[#2C2C2C]' : 'text-white/90'
//                     } ${pathname === link.href ? 'active' : ''}`}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//             </div>

//             <div className="hidden lg:flex items-center gap-4">
//               <a
//                 href="https://wa.me/919876543210?text=Hello!%20I%20am%20interested%20in%20your%20cycles."
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#20BA5A] transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
//               >
//                 <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
//                 </svg>
//                 WhatsApp
//               </a>
//               <Link
//                 href="/products"
//                 className="px-5 py-2.5 bg-[#E8320A] text-white text-sm font-semibold rounded-full hover:bg-[#c42b08] transition-all duration-300 hover:-translate-y-0.5"
//               >
//                 Enquire Now
//               </Link>
//             </div>

//             <button
//               onClick={() => setMenuOpen(!menuOpen)}
//               className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? 'text-[#0D0D0D]' : 'text-white'
//                 }`}
//               aria-label="Toggle menu"
//             >
//               {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>
//         </div>
//       </nav>

//       <div
//         className={`fixed inset-0 z-40 bg-[#0D0D0D] transition-all duration-500 lg:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
//           }`}
//       >
//         <div className="flex flex-col items-center justify-center h-full gap-8">
//           {links.map((link, i) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={`text-3xl sm:text-4xl font-bold text-white hover:text-[#E8320A] transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//                 }`}
//               style={{ transitionDelay: `${i * 80}ms` }}
//             >
//               {link.label}
//             </Link>
//           ))}
//           <a
//             href="https://wa.me/919876543210"
//             target="_blank"
//             rel="noopener noreferrer"
//             className={`mt-4 flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-lg font-semibold rounded-full transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//               }`}
//             style={{ transitionDelay: '320ms' }}
//           >
//             Chat on WhatsApp
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/products', label: 'Products' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reach-us', label: 'Reach Us' },
  { href: '/contact', label: 'Contact' }

];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || !isHome
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 py-3 sm:py-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden transition-transform group-hover:scale-110 duration-300">
                <Image
                  src="https://res.cloudinary.com/dtqyzoorz/image/upload/q_auto/f_auto/v1777378388/logo_clean_1_jl0kgy.png"
                  alt="Cycle World Logo"
                  width={50}
                  height={60}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={`font-black text-lg tracking-tight transition-colors duration-300 ${scrolled || !isHome ? 'text-[#0D0D0D]' : 'text-white'
                    }`}
                >
                  Cycle World
                </span>
                <span
                  className={`text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 ${scrolled || !isHome ? 'text-gray-500' : 'text-white/60'
                    }`}
                >
                  Trusted Distributor
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm transition-colors duration-300 ${scrolled || !isHome ? 'text-[#2C2C2C]' : 'text-white/90'
                    } ${pathname === link.href ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://wa.me/919876543210?text=Hello!%20I%20am%20interested%20in%20your%20cycles."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#20BA5A] transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <Link
                href="/products"
                className="px-5 py-2.5 bg-[#E8320A] text-white text-sm font-semibold rounded-full hover:bg-[#c42b08] transition-all duration-300 hover:-translate-y-0.5"
              >
                Enquire Now
              </Link>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome ? 'text-[#0D0D0D]' : 'text-white'
                }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-[#0D0D0D] transition-all duration-500 lg:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-3xl sm:text-4xl font-bold text-white hover:text-[#E8320A] transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-lg font-semibold rounded-full transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            style={{ transitionDelay: '320ms' }}
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}