// 'use client';

// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Phone, Mail, MapPin, Send, CircleCheck as CheckCircle, Zap, Globe, ShieldCheck } from 'lucide-react';

// export default function ContactPage() {
//   const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', interest: 'general' });
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     const msg = `New Enquiry from Cycle World Website:\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Interest:* ${form.interest}\n*Message:* ${form.message}`;
//     setTimeout(() => {
//       window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
//       setSubmitted(true);
//       setLoading(false);
//     }, 1200);
//   };

//   const MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.196!2d85.81660!3d20.29870!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d3a5b16e8f%3A0x0!2sCycleworld%20from%20MIR%20INT'L%2C%201350%2F2640%2C%20Plot%20no.%20788%2C%20Sum%20Hospital%20Rd%2C%20Bharatpur%2C%20Bhubaneswar%2C%20Odisha%20751029!5e0!3m2!1sen!2sin!4v1700000000000";
//   const MAPS_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029";

//   return (
//     <main className="min-h-screen overflow-hidden">

//       {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//           SECTION 1 — DARK HERO
//       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
//       <section className="bg-[#030303] text-white relative min-h-[60vh] flex items-center justify-center pt-40 pb-24 overflow-hidden">
//         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E8320A]/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
//         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#E8320A]/5 rounded-full blur-[100px] pointer-events-none" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
//           >
//             <Zap className="w-3 h-3 text-[#E8320A] fill-[#E8320A]" />
//             <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Get In Touch</span>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//             className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
//           >
//             BEGIN YOUR <br />
//             <span className="text-[#E8320A] italic font-serif font-light">DIALOGUE</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 0.6 }}
//             transition={{ duration: 1, delay: 0.5 }}
//             className="text-base md:text-xl max-w-2xl mx-auto font-medium px-4 text-white/60"
//           >
//             Whether it&apos;s a technical query or a bespoke build request,
//             our advisors are ready to translate your vision into motion.
//           </motion.p>

//           {/* Quick contact pills in hero */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.7 }}
//             className="flex flex-wrap items-center justify-center gap-3 mt-10"
//           >
//             <a href="tel:+919876543210" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-white/70 text-xs font-semibold hover:bg-white/15 transition-all">
//               <Phone className="w-3 h-3" /> +91 98765 43210
//             </a>
//             <a href="mailto:info@cycleworld.in" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-white/70 text-xs font-semibold hover:bg-white/15 transition-all">
//               <Mail className="w-3 h-3" /> info@cycleworld.in
//             </a>
//             <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8320A]/20 border border-[#E8320A]/30 text-[#E8320A] text-xs font-semibold hover:bg-[#E8320A]/30 transition-all">
//               <MapPin className="w-3 h-3" /> Bharatpur, Bhubaneswar
//             </a>
//           </motion.div>
//         </div>

//         {/* Wave divider dark → white */}
//         <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
//           <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px]">
//             <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="#ffffff" />
//           </svg>
//         </div>
//       </section>

//       {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//           SECTION 2 — WHITE BENTO
//       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
//       <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-12 relative z-10">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">

//           {/* ── Info Side (now light) ── */}
//           <div className="md:col-span-4 grid grid-cols-1 gap-4">

//             {/* Phone */}
//             <motion.a
//               href="tel:+919876543210"
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="p-6 md:p-8 rounded-[2rem] bg-[#F5F5F0] border border-gray-100 group cursor-pointer hover:border-[#E8320A]/40 hover:bg-[#fff5f3] transition-all no-underline text-[#0D0D0D]"
//             >
//               <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
//                 <Phone className="w-5 h-5 text-white" />
//               </div>
//               <h4 className="text-xs font-black tracking-widest text-gray-400 uppercase mb-2">Private Line</h4>
//               <p className="text-lg md:text-xl font-black text-[#0D0D0D]">+91 98765 43210</p>
//               <span className="text-[10px] uppercase font-bold text-[#E8320A]">Priority Support</span>
//             </motion.a>

//             {/* Email */}
//             <motion.a
//               href="mailto:info@cycleworld.in"
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.1 }}
//               className="p-6 md:p-8 rounded-[2rem] bg-[#F5F5F0] border border-gray-100 group cursor-pointer hover:border-[#E8320A]/40 hover:bg-[#fff5f3] transition-all no-underline text-[#0D0D0D]"
//             >
//               <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
//                 <Mail className="w-5 h-5 text-white" />
//               </div>
//               <h4 className="text-xs font-black tracking-widest text-gray-400 uppercase mb-2">Digital Direct</h4>
//               <p className="text-base md:text-lg font-black text-[#0D0D0D] break-all">info@cycleworld.in</p>
//               <span className="text-[10px] uppercase font-bold text-[#E8320A]">24-hour Response</span>
//             </motion.a>

//             {/* Address */}
//             <motion.a
//               href={MAPS_DIRECTIONS}
//               target="_blank"
//               rel="noopener noreferrer"
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               className="p-6 md:p-8 rounded-[2rem] bg-[#0D0D0D] border border-gray-800 group cursor-pointer hover:border-[#E8320A] transition-all no-underline text-white"
//             >
//               <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
//                 <MapPin className="w-5 h-5 text-white" />
//               </div>
//               <h4 className="text-xs font-black tracking-widest text-white/40 uppercase mb-2">Flagship Store</h4>
//               <p className="text-base font-black text-white leading-snug">
//                 1350/2640, Plot No. 788,<br />
//                 Sum Hospital Rd, Bharatpur,<br />
//                 Bhubaneswar, Odisha 751029
//               </p>
//               <span className="text-[10px] uppercase font-bold text-[#E8320A] mt-2 inline-block">
//                 Tap for Directions ↗
//               </span>
//             </motion.a>

//             {/* Badges */}
//             <div className="grid grid-cols-2 gap-3">
//               <div className="p-5 rounded-[1.5rem] bg-[#F5F5F0] border border-gray-100 flex flex-col items-center justify-center text-center">
//                 <ShieldCheck className="w-7 h-7 text-[#E8320A] mb-2" />
//                 <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Verified Partner</span>
//               </div>
//               <div className="p-5 rounded-[1.5rem] bg-[#F5F5F0] border border-gray-100 flex flex-col items-center justify-center text-center">
//                 <Globe className="w-7 h-7 text-[#E8320A] mb-2" />
//                 <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Global Sourcing</span>
//               </div>
//             </div>
//           </div>

//           {/* ── Form Side (dark card on white bg) ── */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.98 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             className="md:col-span-8 bg-[#0D0D0D] rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl"
//           >
//             <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8320A]/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

//             <AnimatePresence mode="wait">
//               {submitted ? (
//                 <motion.div
//                   key="success"
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="text-center py-12 md:py-20 text-white"
//                 >
//                   <div className="w-20 h-20 md:w-24 md:h-24 bg-[#E8320A]/20 rounded-3xl flex items-center justify-center mx-auto mb-6 md:mb-8 rotate-3">
//                     <CheckCircle className="w-10 h-10 md:w-12 md:h-12 text-[#E8320A]" />
//                   </div>
//                   <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase">TRANSMISSION SUCCESSFUL</h3>
//                   <p className="text-white/40 text-base md:text-lg mb-10 font-medium">
//                     Our advisor will reach out to you within 24 hours.
//                   </p>
//                   <button
//                     onClick={() => setSubmitted(false)}
//                     className="px-8 md:px-10 py-4 rounded-full bg-white text-[#0D0D0D] font-black text-[10px] tracking-widest uppercase hover:bg-[#E8320A] hover:text-white transition-all"
//                   >
//                     Send Another Signal
//                   </button>
//                 </motion.div>
//               ) : (
//                 <motion.div key="form" exit={{ opacity: 0 }} className="text-white">
//                   <div className="mb-8 md:mb-10">
//                     <h3 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-3">INQUIRY MATRIX</h3>
//                     <p className="text-white/30 font-medium text-sm">
//                       Fields marked as required must be populated for processing.
//                     </p>
//                   </div>

//                   <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">

//                     <div className="space-y-3">
//                       <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Identifier Name</label>
//                       <input
//                         required name="name" value={form.name} onChange={handleChange}
//                         placeholder="John Doe"
//                         className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 text-sm"
//                       />
//                     </div>

//                     <div className="space-y-3">
//                       <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Primary Line</label>
//                       <input
//                         required name="phone" value={form.phone} onChange={handleChange}
//                         placeholder="+91 XXXXX XXXXX"
//                         className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 text-sm"
//                       />
//                     </div>

//                     <div className="space-y-3 md:col-span-2">
//                       <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Context of Interest</label>
//                       <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
//                         {['MTB', 'Electric', 'Heritage', 'Hybrid'].map((cat) => (
//                           <button
//                             key={cat} type="button"
//                             onClick={() => setForm({ ...form, interest: cat })}
//                             className={`px-3 py-3 rounded-xl border text-[10px] font-black tracking-widest uppercase transition-all ${
//                               form.interest === cat
//                                 ? 'bg-[#E8320A] border-[#E8320A] text-white'
//                                 : 'bg-white/5 border-white/10 text-white/40 hover:border-white/25'
//                             }`}
//                           >
//                             {cat}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     <div className="space-y-3 md:col-span-2">
//                       <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Data Payload (Message)</label>
//                       <textarea
//                         required rows={4} name="message" value={form.message} onChange={handleChange}
//                         placeholder="Describe your requirements..."
//                         className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 resize-none text-sm"
//                       />
//                     </div>

//                     <button
//                       type="submit" disabled={loading}
//                       className="md:col-span-2 bg-white text-[#0D0D0D] font-black text-[11px] tracking-[0.2em] uppercase py-4 md:py-5 rounded-full hover:bg-[#E8320A] hover:text-white transition-all flex items-center justify-center gap-4 group mt-2 overflow-hidden relative disabled:opacity-60 disabled:cursor-not-allowed"
//                     >
//                       <div className="absolute inset-0 bg-[#E8320A]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
//                       <span className="relative z-10 flex items-center gap-3">
//                         {loading ? 'TRANSMITTING...' : (
//                           <>
//                             INITIATE CONNECT
//                             <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//                           </>
//                         )}
//                       </span>
//                     </button>

//                   </form>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         </div>
//       </section>

//       {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//           SECTION 3 — DARK MAP
//       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

//       {/* Wave divider white → dark */}
//       <div className="bg-white overflow-hidden leading-none">
//         <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px] block">
//           <path d="M0,20 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#030303" />
//         </svg>
//       </div>

//       <section className="bg-[#030303] pb-0">
//         {/* Label row */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#E8320A] mb-1">Visit Us</p>
//             <p className="text-white font-black text-base md:text-lg">
//               Cycle World — MIR INT&apos;L
//             </p>
//             <p className="text-white/40 text-xs mt-0.5">
//               1350/2640, Plot No. 788, Sum Hospital Rd, Bharatpur, Bhubaneswar 751029
//             </p>
//           </div>
//           <a
//             href={MAPS_DIRECTIONS}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-2 px-5 py-2.5 bg-[#E8320A] text-white text-[11px] font-black tracking-widest uppercase rounded-full hover:bg-white hover:text-[#0D0D0D] transition-all self-start sm:self-auto"
//           >
//             <MapPin className="w-3.5 h-3.5" />
//             Get Directions
//           </a>
//         </div>

//         {/* Map */}
//         <div className="relative h-[280px] sm:h-[380px] md:h-[480px] w-full group overflow-hidden">
//           <a
//             href={MAPS_DIRECTIONS}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="absolute inset-0 z-10"
//             aria-label="Open directions to Cycle World Bhubaneswar"
//           />
//           <iframe
//             src={MAPS_EMBED}
//             width="100%"
//             height="100%"
//             style={{
//               border: 0,
//               display: 'block',
//               filter: 'grayscale(0.4) brightness(0.85)',
//               transition: 'filter 0.6s ease',
//             }}
//             className="group-hover:[filter:grayscale(0)_brightness(1)]"
//             allowFullScreen
//             loading="lazy"
//             title="Cycle World Bhubaneswar — Plot 788, Sum Hospital Road, Bharatpur"
//           />
//         </div>
//       </section>

//     </main>
//   );
// }
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CircleCheck as CheckCircle, Zap, Globe, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', interest: 'general' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const msg = `New Enquiry from Cycle World Website:\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Interest:* ${form.interest}\n*Message:* ${form.message}`;
    setTimeout(() => {
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  const MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.196!2d85.81660!3d20.29870!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d3a5b16e8f%3A0x0!2sCycleworld%20from%20MIR%20INT'L%2C%201350%2F2640%2C%20Plot%20no.%20788%2C%20Sum%20Hospital%20Rd%2C%20Bharatpur%2C%20Bhubaneswar%2C%20Odisha%20751029!5e0!3m2!1sen!2sin!4v1700000000000";
  const MAPS_DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029";

  return (
    <main className="min-h-screen overflow-hidden">

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1 — DARK HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-[#030303] text-white relative min-h-[60vh] flex items-center justify-center pt-40 pb-24 overflow-hidden">

        {/* ✅ Background image added — same pattern as gallery page */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8008183/pexels-photo-8008183.jpeg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#030303]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-[#030303]/50" />
        </div>

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E8320A]/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#E8320A]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
          >
            <Zap className="w-3 h-3 text-[#E8320A] fill-[#E8320A]" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E8320A]">Get In Touch</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
          >
            BEGIN YOUR <br />
            <span className="text-[#E8320A] italic font-serif font-light">DIALOGUE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base md:text-xl max-w-2xl mx-auto font-medium px-4 text-white/60"
          >
            Whether it&apos;s a technical query or a bespoke build request,
            our advisors are ready to translate your vision into motion.
          </motion.p>

          {/* Quick contact pills in hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-3 mt-10"
          >
            <a href="tel:+919876543210" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-white/70 text-xs font-semibold hover:bg-white/15 transition-all">
              <Phone className="w-3 h-3" /> +91 98765 43210
            </a>
            <a href="mailto:info@cycleworld.in" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/10 text-white/70 text-xs font-semibold hover:bg-white/15 transition-all">
              <Mail className="w-3 h-3" /> info@cycleworld.in
            </a>
            <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8320A]/20 border border-[#E8320A]/30 text-[#E8320A] text-xs font-semibold hover:bg-[#E8320A]/30 transition-all">
              <MapPin className="w-3 h-3" /> Bharatpur, Bhubaneswar
            </a>
          </motion.div>
        </div>

        {/* Wave divider dark → white */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px]">
            <path d="M0,40 C360,0 1080,80 1440,20 L1440,60 L0,60 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2 — WHITE BENTO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">

          {/* ── Info Side (now light) ── */}
          <div className="md:col-span-4 grid grid-cols-1 gap-4">

            {/* Phone */}
            <motion.a
              href="tel:+919876543210"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 md:p-8 rounded-[2rem] bg-[#F5F5F0] border border-gray-100 group cursor-pointer hover:border-[#E8320A]/40 hover:bg-[#fff5f3] transition-all no-underline text-[#0D0D0D]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-xs font-black tracking-widest text-gray-400 uppercase mb-2">Private Line</h4>
              <p className="text-lg md:text-xl font-black text-[#0D0D0D]">+91 98765 43210</p>
              <span className="text-[10px] uppercase font-bold text-[#E8320A]">Priority Support</span>
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:info@cycleworld.in"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 md:p-8 rounded-[2rem] bg-[#F5F5F0] border border-gray-100 group cursor-pointer hover:border-[#E8320A]/40 hover:bg-[#fff5f3] transition-all no-underline text-[#0D0D0D]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-xs font-black tracking-widest text-gray-400 uppercase mb-2">Digital Direct</h4>
              <p className="text-base md:text-lg font-black text-[#0D0D0D] break-all">info@cycleworld.in</p>
              <span className="text-[10px] uppercase font-bold text-[#E8320A]">24-hour Response</span>
            </motion.a>

            {/* Address */}
            <motion.a
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 md:p-8 rounded-[2rem] bg-[#0D0D0D] border border-gray-800 group cursor-pointer hover:border-[#E8320A] transition-all no-underline text-white"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E8320A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-xs font-black tracking-widest text-white/40 uppercase mb-2">Flagship Store</h4>
              <p className="text-base font-black text-white leading-snug">
                1350/2640, Plot No. 788,<br />
                Sum Hospital Rd, Bharatpur,<br />
                Bhubaneswar, Odisha 751029
              </p>
              <span className="text-[10px] uppercase font-bold text-[#E8320A] mt-2 inline-block">
                Tap for Directions ↗
              </span>
            </motion.a>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-5 rounded-[1.5rem] bg-[#F5F5F0] border border-gray-100 flex flex-col items-center justify-center text-center">
                <ShieldCheck className="w-7 h-7 text-[#E8320A] mb-2" />
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Verified Partner</span>
              </div>
              <div className="p-5 rounded-[1.5rem] bg-[#F5F5F0] border border-gray-100 flex flex-col items-center justify-center text-center">
                <Globe className="w-7 h-7 text-[#E8320A] mb-2" />
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Global Sourcing</span>
              </div>
            </div>
          </div>

          {/* ── Form Side (dark card on white bg) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-[#0D0D0D] rounded-[2rem] md:rounded-[3rem] p-6 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8320A]/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 md:py-20 text-white"
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-[#E8320A]/20 rounded-3xl flex items-center justify-center mx-auto mb-6 md:mb-8 rotate-3">
                    <CheckCircle className="w-10 h-10 md:w-12 md:h-12 text-[#E8320A]" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4 uppercase">TRANSMISSION SUCCESSFUL</h3>
                  <p className="text-white/40 text-base md:text-lg mb-10 font-medium">
                    Our advisor will reach out to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 md:px-10 py-4 rounded-full bg-white text-[#0D0D0D] font-black text-[10px] tracking-widest uppercase hover:bg-[#E8320A] hover:text-white transition-all"
                  >
                    Send Another Signal
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" exit={{ opacity: 0 }} className="text-white">
                  <div className="mb-8 md:mb-10">
                    <h3 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-3">INQUIRY MATRIX</h3>
                    <p className="text-white/30 font-medium text-sm">
                      Fields marked as required must be populated for processing.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">

                    <div className="space-y-3">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Identifier Name</label>
                      <input
                        required name="name" value={form.name} onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 text-sm"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Primary Line</label>
                      <input
                        required name="phone" value={form.phone} onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 text-sm"
                      />
                    </div>

                    <div className="space-y-3 md:col-span-2">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Context of Interest</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {['MTB', 'Electric', 'Heritage', 'Hybrid'].map((cat) => (
                          <button
                            key={cat} type="button"
                            onClick={() => setForm({ ...form, interest: cat })}
                            className={`px-3 py-3 rounded-xl border text-[10px] font-black tracking-widest uppercase transition-all ${
                              form.interest === cat
                                ? 'bg-[#E8320A] border-[#E8320A] text-white'
                                : 'bg-white/5 border-white/10 text-white/40 hover:border-white/25'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 md:col-span-2">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Data Payload (Message)</label>
                      <textarea
                        required rows={4} name="message" value={form.message} onChange={handleChange}
                        placeholder="Describe your requirements..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-[#E8320A] transition-all font-medium placeholder:text-white/15 resize-none text-sm"
                      />
                    </div>

                    <button
                      type="submit" disabled={loading}
                      className="md:col-span-2 bg-white text-[#0D0D0D] font-black text-[11px] tracking-[0.2em] uppercase py-4 md:py-5 rounded-full hover:bg-[#E8320A] hover:text-white transition-all flex items-center justify-center gap-4 group mt-2 overflow-hidden relative disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <div className="absolute inset-0 bg-[#E8320A]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <span className="relative z-10 flex items-center gap-3">
                        {loading ? 'TRANSMITTING...' : (
                          <>
                            INITIATE CONNECT
                            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </span>
                    </button>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3 — DARK MAP
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}

      {/* Wave divider white → dark */}
      <div className="bg-white overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px] block">
          <path d="M0,20 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#030303" />
        </svg>
      </div>

      <section className="bg-[#030303] pb-0">
        {/* Label row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[#E8320A] mb-1">Visit Us</p>
            <p className="text-white font-black text-base md:text-lg">
              Cycle World — MIR INT&apos;L
            </p>
            <p className="text-white/40 text-xs mt-0.5">
              1350/2640, Plot No. 788, Sum Hospital Rd, Bharatpur, Bhubaneswar 751029
            </p>
          </div>
          <a
            href={MAPS_DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#E8320A] text-white text-[11px] font-black tracking-widest uppercase rounded-full hover:bg-white hover:text-[#0D0D0D] transition-all self-start sm:self-auto"
          >
            <MapPin className="w-3.5 h-3.5" />
            Get Directions
          </a>
        </div>

        {/* Map */}
        <div className="relative h-[280px] sm:h-[380px] md:h-[480px] w-full group overflow-hidden">
          <a
            href={MAPS_DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 z-10"
            aria-label="Open directions to Cycle World Bhubaneswar"
          />
          <iframe
            src={MAPS_EMBED}
            width="100%"
            height="100%"
            style={{
              border: 0,
              display: 'block',
              filter: 'grayscale(0.4) brightness(0.85)',
              transition: 'filter 0.6s ease',
            }}
            className="group-hover:[filter:grayscale(0)_brightness(1)]"
            allowFullScreen
            loading="lazy"
            title="Cycle World Bhubaneswar — Plot 788, Sum Hospital Road, Bharatpur"
          />
        </div>
      </section>

    </main>
  );
}