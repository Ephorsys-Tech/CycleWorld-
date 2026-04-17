'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, TrendingUp, Bike, Zap, Globe, Cpu } from 'lucide-react';

const milestones = [
  { id: '01', year: '2005', title: 'Heritage Origins', desc: 'Established in Bhubaneswar with a focus on premium mobility and local trust.' },
  { id: '02', year: '2012', title: 'Elite Expansion', desc: 'Secure authorized partnerships with India\'s top cycle manufacturers.' },
  { id: '03', year: '2018', title: 'Digital Frontier', desc: 'Pioneered high-performance electric mobility and digital inventory systems.' },
  { id: '04', year: '2024', title: 'Future-Proofing', desc: 'Integrating smart tech and community-focused hubs across the state.' },
];

const values = [
  { icon: Award, title: 'Absolute Quality', desc: 'Sourcing only the finest engineering from global market leaders.' },
  { icon: Users, title: 'Human Centric', desc: 'Service driven by enthusiasts, for enthusiasts.' },
  { icon: Target, title: 'Precision Focus', desc: 'Every component, every build, checked to perfection.' },
  { icon: Globe, title: 'Statewide Impact', desc: 'A network spanning every corner of Odisha.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function AboutPage() {
  return (
    <main className="bg-[#030303] min-h-screen text-white overflow-hidden pb-20">
      {/* Varko Hero Section with Blur-to-Clear */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
        {/* Deep Glow background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px] pointer-events-none opacity-40 mix-blend-screen" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl"
          >
            <Zap className="w-3 h-3 text-varko-lavender fill-varko-lavender" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-varko-lavender">Legacy Reimagined</span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[110px] font-black tracking-tight leading-[0.9] animate-blur-clear mb-8">
            ENGINEERING <br/> <span className="text-primary italic font-serif font-light">EXCELLENCE</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl max-w-2xl mx-auto font-medium"
          >
            Since 2005, CycleElite has been the quiet force behind Odisha's premium mobility movement. 
            Blurring the lines between tech and heritage.
          </motion.p>
        </div>

        {/* Floating background graphic */}
        <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
           className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none"
        />
      </section>

      {/* Bento Missions Section */}
      <section className="py-24 px-6 lg:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
              OUR <span className="text-primary italic font-serif font-light">TRAJECTORY</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Big Feature Bento Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-8 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 relative overflow-hidden group"
            >
               <div className="absolute top-0 right-0 p-10">
                  <Cpu className="w-20 h-20 text-white/5 group-hover:text-primary/20 transition-colors duration-500" />
               </div>
               <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">01 / CORE MISSION</span>
               <h3 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6">REDEFINING THE <br/> LOCAL STANDARD</h3>
               <p className="text-white/60 text-lg font-medium max-w-lg mb-8">
                  We aim to bridge the gap between global precision and local accessibility, 
                  ensuring every rider in Odisha has access to elite-grade hardware and master-class support.
               </p>
               <div className="flex items-center gap-12 mt-auto">
                 <div>
                    <div className="text-3xl font-black text-white">18+</div>
                    <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Years Presence</div>
                 </div>
                 <div>
                    <div className="text-3xl font-black text-white">50K+</div>
                    <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Active Riders</div>
                 </div>
               </div>
            </motion.div>

            {/* Small Stat Bento Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-4 bg-primary text-background rounded-[2.5rem] p-10 flex flex-col justify-between"
            >
               <div className="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-4xl font-black tracking-tighter uppercase mb-4 leading-none italic">UNSTOPPABLE <br/> MOMENTUM</h4>
                  <p className="text-black/70 font-bold text-sm">Expanding our specialized network to all 30 districts by 2026.</p>
               </div>
            </motion.div>

            {/* Sub-Bento Cards Staggered */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-4 bg-white/5 border border-white/10 rounded-[2.5rem] p-10 group hover:border-varko-lavender/30 transition-all duration-500"
            >
               <div className="text-varko-lavender text-6xl font-black tracking-tighter italic mb-8 opacity-20 group-hover:opacity-100 transition-opacity">02</div>
               <h4 className="text-2xl font-black text-white mb-4 uppercase">Human Mastery</h4>
               <p className="text-white/40 text-sm font-medium">Engineers trained directly by the manufacturers to ensure perfect calibration of every high-end bike.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-8 overflow-hidden rounded-[2.5rem] bg-white/5 border border-white/10 group h-[340px] flex items-center"
            >
               <div className="p-12 w-1/2 relative z-10">
                  <h4 className="text-3xl font-black text-white mb-4 uppercase">Authenticity <br/> Matters</h4>
                  <p className="text-white/40 text-base font-medium">As authorized distributors, we guarantee 100% genuine components and full global warranty support.</p>
               </div>
               <div className="w-1/2 h-full relative">
                  <img 
                    src="https://images.pexels.com/photos/1208777/pexels-photo-1208777.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" 
                    alt="Authentic"
                  />
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-varko-lavender/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-varko-lavender text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Values Matrix</span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">The Foundation of <br/> our <span className="text-primary italic font-serif font-light">Identity</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-white/[0.03] border border-white/5 magnetic-hover group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary group-hover:text-background transition-all duration-500">
                  <v.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-black text-white uppercase mb-4 tracking-tight">{v.title}</h4>
                <p className="text-white/40 text-sm font-medium leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern High-Impact Milestone */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-white/5 border border-white/10 p-12 md:p-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
           
           <div className="grid md:grid-cols-2 gap-20 relative z-10">
              <div>
                 <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter mb-8 leading-none">BUILDING <br/> A LEGACY</h2>
                 <p className="text-white/50 text-xl font-medium mb-12 italic">"We don't just sell cycles; we curate the life cycle of every rider who walks through our doors."</p>
                 <div className="w-20 h-2 bg-primary" />
              </div>
              
              <div className="space-y-12">
                 {milestones.map((m) => (
                    <div key={m.id} className="flex gap-8 group">
                       <div className="text-white/20 font-black text-2xl tracking-tighter group-hover:text-primary transition-colors">{m.id}</div>
                       <div>
                          <h4 className="text-varko-lavender text-sm font-bold tracking-[0.2em] mb-2 uppercase">{m.year} • {m.title}</h4>
                          <p className="text-white/40 text-base font-medium">{m.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </section>
    </main>
  );
}

