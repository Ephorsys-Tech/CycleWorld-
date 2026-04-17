'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CircleCheck as CheckCircle, MessageSquare, Zap, Globe, ShieldCheck } from 'lucide-react';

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
    const msg = `Concierge Request from CycleElite Client:\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Interest:* ${form.interest}\n*Message:* ${form.message}`;
    setTimeout(() => {
      window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitted(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <main className="bg-[#030303] min-h-screen text-white overflow-hidden pb-20">
      {/* Varko Hero with Blur-to-Clear */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
          >
            <Zap className="w-3 h-3 text-varko-lavender fill-varko-lavender" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-varko-lavender">Elite Concierge</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] animate-blur-clear mb-8">
            BEGIN YOUR <br/> <span className="text-primary italic font-serif font-light">DIALOGUE</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl max-w-2xl mx-auto font-medium"
          >
            Whether it's a technical query or a bespoke build request, 
            our advisors are ready to translate your vision into motion.
          </motion.p>
        </div>
      </section>

      {/* Contact Matrix (Bento Grid) */}
      <section className="py-20 px-6 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Info Side (Bento) */}
          <div className="md:col-span-4 grid grid-cols-1 gap-6">
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="p-8 rounded-[2rem] bg-white/5 border border-white/10 group cursor-pointer hover:border-varko-lavender/50 transition-colors"
            >
               <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-primary transition-all">
                  <Phone className="w-5 h-5 text-varko-lavender group-hover:text-background" />
               </div>
               <h4 className="text-xs font-black tracking-widest text-white/30 uppercase mb-2">Private Line</h4>
               <p className="text-xl font-black">+91 98765 43210</p>
               <span className="text-[10px] uppercase font-bold text-primary opacity-60">Priority Support</span>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="p-8 rounded-[2rem] bg-white/5 border border-white/10 group cursor-pointer hover:border-varko-lavender/50 transition-colors"
            >
               <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-primary transition-all">
                  <Mail className="w-5 h-5 text-varko-lavender group-hover:text-background" />
               </div>
               <h4 className="text-xs font-black tracking-widest text-white/30 uppercase mb-2">Digital Direct</h4>
               <p className="text-xl font-black">concierge@cycleelite.in</p>
               <span className="text-[10px] uppercase font-bold text-primary opacity-60">24-hour Response</span>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="p-8 rounded-[2rem] bg-white/5 border border-white/10 group cursor-pointer hover:border-varko-lavender/50 transition-colors"
            >
               <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-primary transition-all">
                  <MapPin className="w-5 h-5 text-varko-lavender group-hover:text-background" />
               </div>
               <h4 className="text-xs font-black tracking-widest text-white/30 uppercase mb-2">Flagship Store</h4>
               <p className="text-xl font-black">Elite Plaza, BBSR</p>
               <span className="text-[10px] uppercase font-bold text-primary opacity-60">Odisha - 751001</span>
            </motion.div>

            {/* Badges Bento */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                 <ShieldCheck className="w-8 h-8 text-primary opacity-40 mb-3" />
                 <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Verified Partner</span>
              </div>
              <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center">
                 <Globe className="w-8 h-8 text-primary opacity-40 mb-3" />
                 <span className="text-[8px] font-black uppercase tracking-widest text-white/40">Global Sourcing</span>
              </div>
            </div>
          </div>

          {/* Form Side (Glassmorphic) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 glass-morphic rounded-[3rem] p-8 md:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-20"
                >
                  <div className="w-24 h-24 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3">
                    <CheckCircle className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-4xl font-black tracking-tight mb-4 uppercase">TRANSMISSION SUCCESSFUL</h3>
                  <p className="text-white/40 text-lg mb-12 font-medium">Our advisor will reach out to you within 24 hours.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="px-10 py-4 rounded-full bg-white text-background font-black text-[10px] tracking-widest uppercase hover:bg-primary transition-all"
                  >
                    Send Another Signal
                  </button>
                </motion.div>
              ) : (
                <motion.div key="form" exit={{ opacity: 0 }}>
                  <div className="mb-12">
                    <h3 className="text-4xl font-black tracking-tighter uppercase mb-4">INQUIRY MATRIX</h3>
                    <p className="text-white/30 font-medium">Fields marked as required must be populated for processing.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Identifier Name</label>
                      <input 
                        required 
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all font-medium placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Primary Line</label>
                      <input 
                        required 
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91" 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all font-medium placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-4 md:col-span-2">
                       <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Context of Interest</label>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {['MTB', 'Electric', 'Heritage', 'Hybrid'].map((cat) => (
                             <button
                                key={cat}
                                type="button"
                                onClick={() => setForm({...form, interest: cat})}
                                className={`px-4 py-3 rounded-xl border text-[10px] font-black tracking-widest uppercase transition-all ${form.interest === cat ? 'bg-primary border-primary text-background' : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'}`}
                             >
                                {cat}
                             </button>
                          ))}
                       </div>
                    </div>
                    <div className="space-y-4 md:col-span-2">
                      <label className="text-[10px] font-black tracking-widest uppercase text-white/30">Data Payload (Message)</label>
                      <textarea 
                        required
                        rows={4}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your requirements..." 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary transition-all font-medium placeholder:text-white/10 resize-none"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={loading}
                      className="md:col-span-2 bg-white text-background font-black text-[11px] tracking-[0.2em] uppercase py-5 rounded-full hover:bg-primary transition-all flex items-center justify-center gap-4 group mt-4 overflow-hidden relative"
                    >
                      <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      <span className="relative z-10 flex items-center gap-4">
                         {loading ? "TRANSMITTING..." : (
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

      {/* Modern Inverted Map */}
      <section className="h-[500px] w-full border-t border-white/5 grayscale invert opacity-30 hover:opacity-100 transition-all duration-700 mt-20">
        <iframe
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.5!2d85.8245!3d20.2961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDE3JzQ2LjAiTiA4NcKwNDknMjguMiJF!5e0!3m2!1sen!2sin!4v1234567890"
           width="100%"
           height="100%"
           style={{ border: 0 }}
           allowFullScreen
           loading="lazy"
           title="Elite Location"
        />
      </section>
    </main>
  );
}

