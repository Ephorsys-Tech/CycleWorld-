import Link from 'next/link';
import { Bike, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 bg-white rounded-xl overflow-hidden flex items-center justify-center p-0.5 border border-white/10 shrink-0">
                <img src="/mylogo.jpeg" alt="CycleWorld Logo" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div>
                <div className="font-black text-xl tracking-tight leading-none text-white">
                  Cycle<span className="text-[#E8320A]">World</span>
                </div>
                <div className="text-[9px] text-white/40 tracking-widest uppercase mt-1">A Unit of MIR International</div>
              </div>
            </div>
            <p className="text-[#E8320A] text-xs font-black tracking-widest uppercase mb-3">
              Your Cycle & E-Bike Source
            </p>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Odisha's most trusted cycle distributor and dealer since 2005. Bringing premium brands to every corner of the state under MIR International Group.
            </p>
            {/* Finance facility badge */}
            <div className="p-3.5 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center gap-3 mb-6 max-w-xs">
              <div className="w-9 h-9 rounded-xl bg-[#E8320A]/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#E8320A]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold text-white">Finance Facility Available</div>
                <div className="text-[10px] text-white/40">Own your dream cycle with easy EMIs</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E8320A] transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E8320A] transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#E8320A] transition-colors duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white/40 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Products', href: '/products' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Reach Us', href: '/reach-us' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-[#E8320A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white/40 mb-5">Our Brands</h4>
            <ul className="space-y-3">
              {['FIREFOX', 'HERCULES', 'HERO LECTRO', 'VAAN', 'TI CYCLES', 'MACH CITY'].map((brand) => (
                <li key={brand}>
                  <span className="text-white/60 text-sm flex items-center gap-2 group cursor-default">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8320A]" />
                    {brand}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white/40 mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+917846912697" className="flex items-start gap-3 text-white/60 hover:text-white transition-colors text-sm group">
                  <Phone className="w-4 h-4 mt-0.5 text-[#E8320A] shrink-0" />
                  +91 78469 12697
                </a>
              </li>
              <li>
                <a href="mailto:info@cycleworld.in" className="flex items-start gap-3 text-white/60 hover:text-white transition-colors text-sm group">
                  <Mail className="w-4 h-4 mt-0.5 text-[#E8320A] shrink-0" />
                  info@cycleworld.in
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/60 hover:text-[#E8320A] transition-colors text-sm group"
                >
                  <MapPin className="w-4 h-4 mt-0.5 text-[#E8320A] shrink-0" />
                  <span>Kalinga Nagar, Sum Hospital Road, Bhubaneswar, Odisha - 751029 (Click for Maps)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917846912697"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#20BA5A] transition-colors duration-300"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Cycleworld. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Trusted Distributor across Odisha & India
          </p>
        </div>
      </div>
    </footer>
  );
}
