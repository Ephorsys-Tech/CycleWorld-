// 'use client';

// import { useState, useRef, useEffect } from 'react';
// import { ArrowRight, Mail, Phone, MapPin, Send, ChevronDown, ChevronUp, ShieldCheck, Wrench, Globe, Bike } from 'lucide-react';

// const faqs = [
//   {
//     q: "What are your store timings?",
//     a: "We're open Monday to Saturday, 9:30 AM – 7:30 PM IST. Sundays by appointment. Come in, no booking needed!",
//   },
//   {
//     q: "Do you offer test rides?",
//     a: "Absolutely! Every bike on our floor is available for a test ride. Just walk in and we'll gear you up. We love bikes as much as you do.",
//   },
//   {
//     q: "Can I book a bike online?",
//     a: "Yes! Browse our collection online and reserve a model. We'll confirm via call or email within 24 hours.",
//   },
//   {
//     q: "Do you do custom builds or modifications?",
//     a: "We love custom work. Bring your vision — whether it's a color swap, gear upgrade, or full rebuild, our manufacturer-trained engineers will make it happen.",
//   },
//   {
//     q: "Are your products genuine and under warranty?",
//     a: "100%. As authorized distributors, every cycle carries a full manufacturer warranty and passes our rigorous in-house quality inspection.",
//   },
//   {
//     q: "What about servicing and repairs?",
//     a: "Our workshop is open 6 days a week. From basic tune-ups to full overhauls — our expert technicians keep your ride in peak condition.",
//   },
// ];

// const badges = [
//   { icon: ShieldCheck, label: 'Authorized Dealer', desc: 'Genuine products, full warranty' },
//   { icon: Wrench, label: 'Expert Service', desc: 'Manufacturer-trained technicians' },
//   { icon: Globe, label: 'Global Brands', desc: 'World-class names, local access' },
//   { icon: Bike, label: 'Multi-Brand Store', desc: 'Road, MTB, hybrid & e-bikes' },
// ];

// function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div style={{ borderBottom: '1px solid rgba(13,13,13,0.1)', animationDelay: `${index * 80}ms` }} className="faq-item">
//       <button
//         onClick={() => setOpen(!open)}
//         style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.15rem 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '1rem' }}
//       >
//         <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0D0D0D', lineHeight: 1.4 }}>{q}</span>
//         <span style={{
//           flexShrink: 0, width: 28, height: 28, borderRadius: '50%',
//           background: open ? '#E8320A' : 'transparent',
//           border: '2px solid', borderColor: open ? '#E8320A' : '#0D0D0D',
//           display: 'flex', alignItems: 'center', justifyContent: 'center',
//           transition: 'all 0.3s ease', color: open ? '#fff' : '#0D0D0D',
//         }}>
//           {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
//         </span>
//       </button>
//       <div style={{ overflow: 'hidden', maxHeight: open ? '300px' : '0', transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
//         <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75, paddingBottom: '1.15rem', margin: 0 }}>{a}</p>
//       </div>
//     </div>
//   );
// }

// function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
//   const [count, setCount] = useState(0);
//   const ref = useRef<HTMLSpanElement>(null);
//   const started = useRef(false);
//   useEffect(() => {
//     const observer = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting && !started.current) {
//         started.current = true;
//         let start = 0;
//         const step = target / 40;
//         const interval = setInterval(() => {
//           start += step;
//           if (start >= target) { setCount(target); clearInterval(interval); }
//           else setCount(Math.floor(start));
//         }, 30);
//       }
//     }, { threshold: 0.3 });
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, [target]);
//   return <span ref={ref}>{count}{suffix}</span>;
// }

// export default function ReachUs() {
//   const [form, setForm] = useState({ name: '', phone: '', email: '', interest: 'MTB', message: '' });
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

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

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&display=swap');

//         .reach-root *, .reach-root *::before, .reach-root *::after { box-sizing: border-box; }
//         .reach-root { font-family: 'DM Sans', sans-serif; }
//         .reach-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.02em; }

//         .reach-tag {
//           display: inline-flex; align-items: center; gap: 8px;
//           color: #E8320A; font-size: 11px; font-weight: 700;
//           letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 16px;
//         }
//         .reach-tag span { width: 32px; height: 1px; background: #E8320A; display: block; }

//         .contact-pill {
//           display: flex; align-items: center; gap: 14px;
//           background: #F5F5F0; border-radius: 14px; padding: 1rem 1.4rem;
//           transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
//           text-decoration: none; color: inherit;
//         }
//         .contact-pill:hover { background: #E8320A; transform: translateX(6px); }
//         .contact-pill:hover .pill-icon { background: rgba(255,255,255,0.15); }
//         .contact-pill:hover .pill-text { color: #fff; }
//         .contact-pill:hover .pill-label { color: rgba(255,255,255,0.65); }
//         .contact-pill:hover .pill-arrow { opacity: 0.7; color: #fff; }

//         .pill-icon {
//           width: 42px; height: 42px; border-radius: 10px; flex-shrink: 0;
//           background: #E8320A; color: #fff;
//           display: flex; align-items: center; justify-content: center;
//           transition: background 0.3s ease;
//         }

//         .badge-card {
//           background: #F5F5F0; border-radius: 14px; padding: 1rem 1.2rem;
//           display: flex; align-items: flex-start; gap: 12px;
//           transition: transform 0.3s ease;
//         }
//         .badge-card:hover { transform: translateY(-3px); }
//         .badge-icon {
//           width: 36px; height: 36px; border-radius: 9px; flex-shrink: 0;
//           background: #fff; border: 1px solid #e5e5e5;
//           display: flex; align-items: center; justify-content: center;
//         }

//         .stat-card { background: #F5F5F0; border-radius: 16px; padding: 1.4rem 1rem; text-align: center; transition: transform 0.3s ease; }
//         .stat-card:hover { transform: translateY(-4px); }

//         .form-field {
//           width: 100%; padding: 13px 16px;
//           background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.1);
//           border-radius: 12px; font-family: 'DM Sans', sans-serif;
//           font-size: 0.92rem; color: #fff; outline: none;
//           transition: border-color 0.3s ease;
//         }
//         .form-field:focus { border-color: #E8320A; background: rgba(255,255,255,0.09); }
//         .form-field::placeholder { color: rgba(255,255,255,0.2); }

//         .field-label {
//           display: block; font-size: 0.7rem; font-weight: 700;
//           color: rgba(255,255,255,0.4); text-transform: uppercase;
//           letter-spacing: 0.12em; margin-bottom: 8px;
//         }

//         .interest-btn {
//           padding: 9px 8px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.1);
//           background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.4);
//           font-family: 'DM Sans', sans-serif; font-size: 0.72rem; font-weight: 700;
//           text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer;
//           transition: all 0.2s ease; width: 100%;
//         }
//         .interest-btn:hover { border-color: rgba(255,255,255,0.25); color: rgba(255,255,255,0.7); }
//         .interest-btn.active { background: #E8320A; border-color: #E8320A; color: #fff; }

//         .submit-btn {
//           width: 100%; padding: 15px; border-radius: 50px; border: none; cursor: pointer;
//           background: #fff; color: #0D0D0D;
//           font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 0.92rem;
//           display: flex; align-items: center; justify-content: center; gap: 10px;
//           transition: all 0.3s cubic-bezier(0.16,1,0.3,1); margin-top: 8px;
//           position: relative; overflow: hidden;
//         }
//         .submit-btn::after {
//           content: ''; position: absolute; inset: 0;
//           background: #E8320A; transform: translateY(100%);
//           transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
//         }
//         .submit-btn:hover { color: #fff; gap: 14px; }
//         .submit-btn:hover::after { transform: translateY(0); }
//         .submit-btn > * { position: relative; z-index: 1; }
//         .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

//         .faq-item { animation: fadeUp 0.5s ease both; }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

//         .map-wrap { border-radius: 16px; overflow: hidden; border: 1px solid #e5e5e5; height: 200px; margin-bottom: 48px; }
//         .map-wrap iframe { display: block; }

//         .section-divider { width: 48px; height: 4px; background: #E8320A; border-radius: 2px; margin-bottom: 1.4rem; }

//         @media (max-width: 900px) {
//           .reach-grid { grid-template-columns: 1fr !important; }
//           .form-col { position: static !important; }
//         }
//         @media (max-width: 580px) {
//           .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
//           .badges-grid { grid-template-columns: 1fr !important; }
//           .form-name-phone { grid-template-columns: 1fr !important; }
//           .interest-grid { grid-template-columns: repeat(2, 1fr) !important; }
//         }
//       `}</style>

//       <section className="reach-root" style={{ background: '#fff', padding: 'clamp(60px, 8vw, 100px) 0' }}>
//         <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>

//           {/* Header */}
//           <div style={{ marginBottom: 56 }}>
//             <div className="reach-tag"><span />Get In Touch</div>
//             <h1 className="reach-display" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', color: '#0D0D0D', lineHeight: 0.95, margin: '0 0 20px' }}>
//               LET'S TALK<br /><span style={{ color: '#E8320A' }}>BIKES.</span>
//             </h1>
//             <p style={{ color: '#666', fontSize: '1.05rem', maxWidth: 500, lineHeight: 1.75, margin: 0 }}>
//               Interested in talking about bikes? Step into our showroom on{' '}
//               <strong style={{ color: '#0D0D0D' }}>Sum Hospital Road, Kalinga Nagar</strong> — or just come by to chat.
//               We love discussing bikes, bikes, bikes!
//             </p>
//           </div>

//           {/* Stats */}
//           <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 64 }}>
//             {[
//               { val: 500, suffix: '+', label: 'Bikes Sold' },
//               { val: 12, suffix: '+', label: 'Years of Passion' },
//               { val: 98, suffix: '%', label: 'Happy Riders' },
//               { val: 100, suffix: '+', label: 'Models in Store' },
//             ].map((s) => (
//               <div key={s.label} className="stat-card">
//                 <div className="reach-display" style={{ fontSize: '2.3rem', color: '#E8320A', lineHeight: 1 }}>
//                   <AnimatedCounter target={s.val} suffix={s.suffix} />
//                 </div>
//                 <p style={{ margin: '6px 0 0', fontSize: '0.72rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</p>
//               </div>
//             ))}
//           </div>

//           {/* Main Grid */}
//           <div className="reach-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' }}>

//             {/* LEFT */}
//             <div>
//               <div className="section-divider" />
//               <h2 className="reach-display" style={{ fontSize: '2rem', color: '#0D0D0D', marginBottom: 24 }}>FIND US</h2>

//               <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
//                 <a href="mailto:info@cycleworld.in" className="contact-pill">
//                   <div className="pill-icon"><Mail size={18} /></div>
//                   <div>
//                     <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email Us</div>
//                     <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>info@cycleworld.in</div>
//                   </div>
//                   <ArrowRight size={15} className="pill-arrow" style={{ marginLeft: 'auto', opacity: 0.3 }} />
//                 </a>

//                 <a href="tel:+919876543210" className="contact-pill">
//                   <div className="pill-icon"><Phone size={18} /></div>
//                   <div>
//                     <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Let's Talk Bikes!</div>
//                     <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>+91 98765 43210</div>
//                   </div>
//                   <ArrowRight size={15} className="pill-arrow" style={{ marginLeft: 'auto', opacity: 0.3 }} />
//                 </a>

//                 <div className="contact-pill" style={{ cursor: 'default' }}>
//                   <div className="pill-icon"><MapPin size={18} /></div>
//                   <div>
//                     <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Visit The Showroom</div>
//                     <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>Kalinga Nagar, Sum Hospital Road, Bhubaneswar</div>
//                   </div>
//                 </div>
//               </div>

//               {/* Badges */}
//               <div className="badges-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 36 }}>
//                 {badges.map((b) => (
//                   <div key={b.label} className="badge-card">
//                     <div className="badge-icon"><b.icon size={15} color="#E8320A" /></div>
//                     <div>
//                       <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0D0D0D', marginBottom: 2 }}>{b.label}</div>
//                       <div style={{ fontSize: '0.72rem', color: '#888', lineHeight: 1.5 }}>{b.desc}</div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Map */}
//               <a
//                 href="https://www.google.com/maps/search/?api=1&query=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{ display: 'block', textDecoration: 'none', marginBottom: 8 }}
//               >
//                 <div className="map-wrap" style={{ marginBottom: 0, position: 'relative' }}>
//                   <iframe
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.196!2d85.81660!3d20.29870!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909eba8ac00d7%3A0x7e0e1f0e7e0e1f0e!2sSum%20Hospital%20Rd%2C%20Bharatpur%2C%20Bhubaneswar%2C%20Odisha%20751029!5e0!3m2!1sen!2sin!4v1700000000000"
//                     width="100%" height="200"
//                     style={{ border: 0, display: 'block', pointerEvents: 'none' }}
//                     allowFullScreen loading="lazy"
//                     title="Cycle World Bhubaneswar — Plot 788, Sum Hospital Road, Bharatpur"
//                   />
//                   {/* Overlay to capture click and redirect to Google Maps */}
//                   <div style={{
//                     position: 'absolute', inset: 0,
//                     cursor: 'pointer', zIndex: 2,
//                     display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
//                     padding: 10,
//                   }}>
//                     <span style={{
//                       background: '#0D0D0D', color: '#fff',
//                       fontSize: '0.72rem', fontWeight: 700,
//                       padding: '5px 12px', borderRadius: 50,
//                       display: 'flex', alignItems: 'center', gap: 5,
//                       letterSpacing: '0.05em',
//                     }}>
//                       <MapPin size={11} /> Open in Maps
//                     </span>
//                   </div>
//                 </div>
//               </a>
//               <p style={{ fontSize: '0.78rem', color: '#888', marginBottom: 48, display: 'flex', alignItems: 'center', gap: 5 }}>
//                 <MapPin size={12} color="#E8320A" />
//                 1350/2640, Plot No. 788, Sum Hospital Rd, Bharatpur, Bhubaneswar 751029
//               </p>

//               {/* FAQ */}
//               <div className="section-divider" />
//               <h2 className="reach-display" style={{ fontSize: '2rem', color: '#0D0D0D', marginBottom: 6 }}>QUICK ANSWERS</h2>
//               <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: 18 }}>Everything you'd ask before stepping in.</p>
//               {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} index={i} />)}
//             </div>

//             {/* RIGHT — Form */}
//             <div className="form-col" style={{ position: 'sticky', top: 32 }}>
//               <div style={{ background: '#0D0D0D', borderRadius: 24, padding: 'clamp(1.8rem, 4vw, 2.6rem)' }}>

//                 <div style={{ marginBottom: 28 }}>
//                   <div className="reach-tag" style={{ color: '#E8320A' }}><span style={{ background: '#E8320A' }} />Let's Get Together</div>
//                   <h2 className="reach-display" style={{ fontSize: '2.2rem', color: '#fff', margin: 0, lineHeight: 1.05 }}>
//                     DROP US<br />A MESSAGE
//                   </h2>
//                   <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.83rem', marginTop: 10, lineHeight: 1.6 }}>
//                     Fill in the form and we'll get back within one business day — or ping us on WhatsApp for a quicker reply!
//                   </p>
//                 </div>

//                 {submitted ? (
//                   <div style={{ textAlign: 'center', padding: '2rem 0' }}>
//                     <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(232,50,10,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
//                       <Send size={28} color="#E8320A" />
//                     </div>
//                     <h3 className="reach-display" style={{ fontSize: '1.8rem', color: '#fff', marginBottom: 10 }}>MESSAGE SENT!</h3>
//                     <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', marginBottom: 20 }}>Our advisor will reach out to you within 24 hours.</p>
//                     <button
//                       onClick={() => setSubmitted(false)}
//                       style={{ padding: '10px 28px', borderRadius: 50, border: '1.5px solid rgba(255,255,255,0.2)', background: 'none', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
//                     >
//                       Send Another
//                     </button>
//                   </div>
//                 ) : (
//                   <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//                     <div className="form-name-phone" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                       <div>
//                         <label className="field-label">Your name</label>
//                         <input className="form-field" type="text" placeholder="e.g. Rahul Das" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
//                       </div>
//                       <div>
//                         <label className="field-label">Phone number</label>
//                         <input className="form-field" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
//                       </div>
//                     </div>

//                     <div>
//                       <label className="field-label">Where can we email you back?</label>
//                       <input className="form-field" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
//                     </div>

//                     <div>
//                       <label className="field-label">I'm interested in</label>
//                       <div className="interest-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
//                         {['MTB', 'Electric', 'Hybrid', 'Road'].map((cat) => (
//                           <button key={cat} type="button" onClick={() => setForm({ ...form, interest: cat })} className={`interest-btn${form.interest === cat ? ' active' : ''}`}>
//                             {cat}
//                           </button>
//                         ))}
//                       </div>
//                     </div>

//                     <div>
//                       <label className="field-label">What's on your mind?</label>
//                       <textarea className="form-field" rows={4} placeholder="Tell us about your dream bike, a query, or just say hi!" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ resize: 'none' }} />
//                     </div>

//                     <button className="submit-btn" type="submit" disabled={loading}>
//                       <span>{loading ? 'Sending...' : 'Send Message'}</span>
//                       <Send size={15} />
//                     </button>
//                   </form>
//                 )}
//               </div>

//               {/* WhatsApp */}
//               <a
//                 href="https://wa.me/919876543210?text=Hello!%20I%27m%20interested%20in%20Cycle%20World%20bikes."
//                 target="_blank" rel="noopener noreferrer"
//                 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 12, padding: '13px 20px', borderRadius: 50, background: '#25D366', color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '0.88rem', transition: 'background 0.3s ease' }}
//                 onMouseEnter={e => (e.currentTarget.style.background = '#1ead54')}
//                 onMouseLeave={e => (e.currentTarget.style.background = '#25D366')}
//               >
//                 <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
//                 </svg>
//                 Quick Chat on WhatsApp
//               </a>
//             </div>

//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send, ChevronDown, ChevronUp, ShieldCheck, Wrench, Globe, Bike } from 'lucide-react';

const faqs = [
  {
    q: "What are your store timings?",
    a: "We're open Monday to Saturday, 9:30 AM – 7:30 PM IST. Sundays by appointment. Come in, no booking needed!",
  },
  {
    q: "Do you offer test rides?",
    a: "Absolutely! Every bike on our floor is available for a test ride. Just walk in and we'll gear you up. We love bikes as much as you do.",
  },
  {
    q: "Can I book a bike online?",
    a: "Yes! Browse our collection online and reserve a model. We'll confirm via call or email within 24 hours.",
  },
  {
    q: "Do you do custom builds or modifications?",
    a: "We love custom work. Bring your vision — whether it's a color swap, gear upgrade, or full rebuild, our manufacturer-trained engineers will make it happen.",
  },
  {
    q: "Are your products genuine and under warranty?",
    a: "100%. As authorized distributors, every cycle carries a full manufacturer warranty and passes our rigorous in-house quality inspection.",
  },
  {
    q: "What about servicing and repairs?",
    a: "Our workshop is open 6 days a week. From basic tune-ups to full overhauls — our expert technicians keep your ride in peak condition.",
  },
];

const badges = [
  { icon: ShieldCheck, label: 'Authorized Dealer', desc: 'Genuine products, full warranty' },
  { icon: Wrench, label: 'Expert Service', desc: 'Manufacturer-trained technicians' },
  { icon: Globe, label: 'Global Brands', desc: 'World-class names, local access' },
  { icon: Bike, label: 'Multi-Brand Store', desc: 'Road, MTB, hybrid & e-bikes' },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(13,13,13,0.1)', animationDelay: `${index * 80}ms` }} className="faq-item">
      <button
        onClick={() => setOpen(!open)}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.15rem 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '1rem' }}
      >
        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0D0D0D', lineHeight: 1.4 }}>{q}</span>
        <span style={{
          flexShrink: 0, width: 28, height: 28, borderRadius: '50%',
          background: open ? '#E8320A' : 'transparent',
          border: '2px solid', borderColor: open ? '#E8320A' : '#0D0D0D',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s ease', color: open ? '#fff' : '#0D0D0D',
        }}>
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>
      <div style={{ overflow: 'hidden', maxHeight: open ? '300px' : '0', transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <p style={{ color: '#555', fontSize: '0.9rem', lineHeight: 1.75, paddingBottom: '1.15rem', margin: 0 }}>{a}</p>
      </div>
    </div>
  );
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = target / 40;
        const interval = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(interval); }
          else setCount(Math.floor(start));
        }, 30);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function ReachUs() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: 'MTB', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&display=swap');

        .reach-root *, .reach-root *::before, .reach-root *::after { box-sizing: border-box; }
        .reach-root { font-family: 'DM Sans', sans-serif; }
        .reach-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.02em; }

        .reach-tag {
          display: inline-flex; align-items: center; gap: 8px;
          color: #E8320A; font-size: 11px; font-weight: 700;
          letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 16px;
        }
        .reach-tag span { width: 32px; height: 1px; background: #E8320A; display: block; }

        .contact-pill {
          display: flex; align-items: center; gap: 14px;
          background: #F5F5F0; border-radius: 14px; padding: 1rem 1.4rem;
          transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
          text-decoration: none; color: inherit;
        }
        .contact-pill:hover { background: #E8320A; transform: translateX(6px); }
        .contact-pill:hover .pill-icon { background: rgba(255,255,255,0.15); }
        .contact-pill:hover .pill-text { color: #fff; }
        .contact-pill:hover .pill-label { color: rgba(255,255,255,0.65); }
        .contact-pill:hover .pill-arrow { opacity: 0.7; color: #fff; }

        .pill-icon {
          width: 42px; height: 42px; border-radius: 10px; flex-shrink: 0;
          background: #E8320A; color: #fff;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.3s ease;
        }

        .badge-card {
          background: #F5F5F0; border-radius: 14px; padding: 1rem 1.2rem;
          display: flex; align-items: flex-start; gap: 12px;
          transition: transform 0.3s ease;
        }
        .badge-card:hover { transform: translateY(-3px); }
        .badge-icon {
          width: 36px; height: 36px; border-radius: 9px; flex-shrink: 0;
          background: #fff; border: 1px solid #e5e5e5;
          display: flex; align-items: center; justify-content: center;
        }

        .stat-card { background: #F5F5F0; border-radius: 16px; padding: 1.4rem 1rem; text-align: center; transition: transform 0.3s ease; }
        .stat-card:hover { transform: translateY(-4px); }

        .form-field {
          width: 100%; padding: 13px 16px;
          background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.1);
          border-radius: 12px; font-family: 'DM Sans', sans-serif;
          font-size: 0.92rem; color: #fff; outline: none;
          transition: border-color 0.3s ease;
        }
        .form-field:focus { border-color: #E8320A; background: rgba(255,255,255,0.09); }
        .form-field::placeholder { color: rgba(255,255,255,0.2); }

        .field-label {
          display: block; font-size: 0.7rem; font-weight: 700;
          color: rgba(255,255,255,0.4); text-transform: uppercase;
          letter-spacing: 0.12em; margin-bottom: 8px;
        }

        .interest-btn {
          padding: 9px 8px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.4);
          font-family: 'DM Sans', sans-serif; font-size: 0.72rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer;
          transition: all 0.2s ease; width: 100%;
        }
        .interest-btn:hover { border-color: rgba(255,255,255,0.25); color: rgba(255,255,255,0.7); }
        .interest-btn.active { background: #E8320A; border-color: #E8320A; color: #fff; }

        .submit-btn {
          width: 100%; padding: 15px; border-radius: 50px; border: none; cursor: pointer;
          background: #fff; color: #0D0D0D;
          font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 0.92rem;
          display: flex; align-items: center; justify-content: center; gap: 10px;
          transition: all 0.3s cubic-bezier(0.16,1,0.3,1); margin-top: 8px;
          position: relative; overflow: hidden;
        }
        .submit-btn::after {
          content: ''; position: absolute; inset: 0;
          background: #E8320A; transform: translateY(100%);
          transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
        }
        .submit-btn:hover { color: #fff; gap: 14px; }
        .submit-btn:hover::after { transform: translateY(0); }
        .submit-btn > * { position: relative; z-index: 1; }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .faq-item { animation: fadeUp 0.5s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }

        .map-wrap { border-radius: 16px; overflow: hidden; border: 1px solid #e5e5e5; height: 200px; margin-bottom: 48px; }
        .map-wrap iframe { display: block; }

        .section-divider { width: 48px; height: 4px; background: #E8320A; border-radius: 2px; margin-bottom: 1.4rem; }

        @media (max-width: 900px) {
          .reach-grid { grid-template-columns: 1fr !important; }
          .form-col { position: static !important; }
        }
        @media (max-width: 580px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .badges-grid { grid-template-columns: 1fr !important; }
          .form-name-phone { grid-template-columns: 1fr !important; }
          .interest-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO SECTION — with bg image
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        className="reach-root"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#030303',
          color: '#fff',
          padding: 'clamp(100px, 14vw, 160px) 0 clamp(60px, 8vw, 100px)',
        }}
      >
        
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="https://images.pexels.com/photos/7099138/pexels-photo-7099138.png"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(3,3,3,0.80)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #030303 0%, rgba(3,3,3,0.40) 50%, rgba(3,3,3,0.50) 100%)' }} />
        </div>

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)', position: 'relative', zIndex: 10 }}>
          <div className="reach-tag" style={{ color: '#E8320A' }}>
            <span style={{ background: '#E8320A' }} />
            Get In Touch
          </div>
          <h1
            className="reach-display"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)', color: '#fff', lineHeight: 0.92, margin: '0 0 24px' }}
          >
            LET&apos;S TALK<br /><span style={{ color: '#E8320A' }}>BIKES.</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', maxWidth: 500, lineHeight: 1.75, margin: 0 }}>
            Interested in talking about bikes? Step into our showroom on{' '}
            <strong style={{ color: '#fff' }}>Sum Hospital Road, Kalinga Nagar</strong> — or just come by to chat.
            We love discussing bikes, bikes, bikes!
          </p>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          MAIN CONTENT SECTION
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="reach-root" style={{ background: '#fff', padding: 'clamp(60px, 8vw, 100px) 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px)' }}>

          {/* Stats */}
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 64 }}>
            {[
              { val: 500, suffix: '+', label: 'Bikes Sold' },
              { val: 12, suffix: '+', label: 'Years of Passion' },
              { val: 98, suffix: '%', label: 'Happy Riders' },
              { val: 100, suffix: '+', label: 'Models in Store' },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="reach-display" style={{ fontSize: '2.3rem', color: '#E8320A', lineHeight: 1 }}>
                  <AnimatedCounter target={s.val} suffix={s.suffix} />
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.72rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Main Grid */}
          <div className="reach-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 52, alignItems: 'start' }}>

            {/* LEFT */}
            <div>
              <div className="section-divider" />
              <h2 className="reach-display" style={{ fontSize: '2rem', color: '#0D0D0D', marginBottom: 24 }}>FIND US</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
                <a href="mailto:info@cycleworld.in" className="contact-pill">
                  <div className="pill-icon"><Mail size={18} /></div>
                  <div>
                    <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Email Us</div>
                    <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>info@cycleworld.in</div>
                  </div>
                  <ArrowRight size={15} className="pill-arrow" style={{ marginLeft: 'auto', opacity: 0.3 }} />
                </a>

                <a href="tel:+919876543210" className="contact-pill">
                  <div className="pill-icon"><Phone size={18} /></div>
                  <div>
                    <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Let's Talk Bikes!</div>
                    <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>+91 98765 43210</div>
                  </div>
                  <ArrowRight size={15} className="pill-arrow" style={{ marginLeft: 'auto', opacity: 0.3 }} />
                </a>

                <div className="contact-pill" style={{ cursor: 'default' }}>
                  <div className="pill-icon"><MapPin size={18} /></div>
                  <div>
                    <div className="pill-label" style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Visit The Showroom</div>
                    <div className="pill-text" style={{ fontWeight: 700, color: '#0D0D0D', fontSize: '0.93rem' }}>Kalinga Nagar, Sum Hospital Road, Bhubaneswar</div>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="badges-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 36 }}>
                {badges.map((b) => (
                  <div key={b.label} className="badge-card">
                    <div className="badge-icon"><b.icon size={15} color="#E8320A" /></div>
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0D0D0D', marginBottom: 2 }}>{b.label}</div>
                      <div style={{ fontSize: '0.72rem', color: '#888', lineHeight: 1.5 }}>{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Cycleworld+MIR+INTL+Plot+788+Sum+Hospital+Road+Bharatpur+Bhubaneswar+Odisha+751029"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', textDecoration: 'none', marginBottom: 8 }}
              >
                <div className="map-wrap" style={{ marginBottom: 0, position: 'relative' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.196!2d85.81660!3d20.29870!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909eba8ac00d7%3A0x7e0e1f0e7e0e1f0e!2sSum%20Hospital%20Rd%2C%20Bharatpur%2C%20Bhubaneswar%2C%20Odisha%20751029!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%" height="200"
                    style={{ border: 0, display: 'block', pointerEvents: 'none' }}
                    allowFullScreen loading="lazy"
                    title="Cycle World Bhubaneswar — Plot 788, Sum Hospital Road, Bharatpur"
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    cursor: 'pointer', zIndex: 2,
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
                    padding: 10,
                  }}>
                    <span style={{
                      background: '#0D0D0D', color: '#fff',
                      fontSize: '0.72rem', fontWeight: 700,
                      padding: '5px 12px', borderRadius: 50,
                      display: 'flex', alignItems: 'center', gap: 5,
                      letterSpacing: '0.05em',
                    }}>
                      <MapPin size={11} /> Open in Maps
                    </span>
                  </div>
                </div>
              </a>
              <p style={{ fontSize: '0.78rem', color: '#888', marginBottom: 48, display: 'flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={12} color="#E8320A" />
                1350/2640, Plot No. 788, Sum Hospital Rd, Bharatpur, Bhubaneswar 751029
              </p>

              {/* FAQ */}
              <div className="section-divider" />
              <h2 className="reach-display" style={{ fontSize: '2rem', color: '#0D0D0D', marginBottom: 6 }}>QUICK ANSWERS</h2>
              <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: 18 }}>Everything you'd ask before stepping in.</p>
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} index={i} />)}
            </div>

            {/* RIGHT — Form */}
            <div className="form-col" style={{ position: 'sticky', top: 32 }}>
              <div style={{ background: '#0D0D0D', borderRadius: 24, padding: 'clamp(1.8rem, 4vw, 2.6rem)' }}>

                <div style={{ marginBottom: 28 }}>
                  <div className="reach-tag" style={{ color: '#E8320A' }}><span style={{ background: '#E8320A' }} />Let's Get Together</div>
                  <h2 className="reach-display" style={{ fontSize: '2.2rem', color: '#fff', margin: 0, lineHeight: 1.05 }}>
                    DROP US<br />A MESSAGE
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.83rem', marginTop: 10, lineHeight: 1.6 }}>
                    Fill in the form and we'll get back within one business day — or ping us on WhatsApp for a quicker reply!
                  </p>
                </div>

                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(232,50,10,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                      <Send size={28} color="#E8320A" />
                    </div>
                    <h3 className="reach-display" style={{ fontSize: '1.8rem', color: '#fff', marginBottom: 10 }}>MESSAGE SENT!</h3>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', marginBottom: 20 }}>Our advisor will reach out to you within 24 hours.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      style={{ padding: '10px 28px', borderRadius: 50, border: '1.5px solid rgba(255,255,255,0.2)', background: 'none', color: '#fff', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="form-name-phone" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <div>
                        <label className="field-label">Your name</label>
                        <input className="form-field" type="text" placeholder="e.g. Rahul Das" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                      </div>
                      <div>
                        <label className="field-label">Phone number</label>
                        <input className="form-field" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                      </div>
                    </div>

                    <div>
                      <label className="field-label">Where can we email you back?</label>
                      <input className="form-field" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                    </div>

                    <div>
                      <label className="field-label">I'm interested in</label>
                      <div className="interest-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
                        {['MTB', 'Electric', 'Hybrid', 'Road'].map((cat) => (
                          <button key={cat} type="button" onClick={() => setForm({ ...form, interest: cat })} className={`interest-btn${form.interest === cat ? ' active' : ''}`}>
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="field-label">What's on your mind?</label>
                      <textarea className="form-field" rows={4} placeholder="Tell us about your dream bike, a query, or just say hi!" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ resize: 'none' }} />
                    </div>

                    <button className="submit-btn" type="submit" disabled={loading}>
                      <span>{loading ? 'Sending...' : 'Send Message'}</span>
                      <Send size={15} />
                    </button>
                  </form>
                )}
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919876543210?text=Hello!%20I%27m%20interested%20in%20Cycle%20World%20bikes."
                target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 12, padding: '13px 20px', borderRadius: 50, background: '#25D366', color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '0.88rem', transition: 'background 0.3s ease' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#1ead54')}
                onMouseLeave={e => (e.currentTarget.style.background = '#25D366')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Quick Chat on WhatsApp
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}