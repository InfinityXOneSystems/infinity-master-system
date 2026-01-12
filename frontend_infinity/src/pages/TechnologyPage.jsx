
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Cpu, Server, Network } from 'lucide-react';

const TechnologyPage = () => {
  return (
    <>
      <Helmet><title>Technology | Infinity X</title></Helmet>
      <div className="min-h-screen pt-40 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
        
        {/* Background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0066FF]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
             <div className="flex justify-center gap-8 mb-16 opacity-50">
                <Cpu size={32} className="text-[#0066FF] animate-pulse" />
                <Server size={32} className="text-[#0066FF] animate-pulse delay-75" />
                <Network size={32} className="text-[#0066FF] animate-pulse delay-150" />
             </div>

             <div className="w-24 h-24 mx-auto bg-[#0066FF]/10 rounded-full flex items-center justify-center border border-[#0066FF]/30 mb-12 shadow-[0_0_50px_rgba(0,102,255,0.3)] animate-pulse-slow relative">
                <div className="w-3 h-3 bg-[#0066FF] rounded-full shadow-[0_0_15px_#0066FF] z-10" />
                <div className="absolute inset-0 rounded-full border border-[#0066FF] animate-ping opacity-20" />
             </div>
             
             <h1 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter leading-none text-[rgb(var(--foreground))]">
               We don't just sell tools. <br />
               We deliver <span className="text-[#0066FF] text-glow">results.</span>
             </h1>
             
             <div className="glass-panel p-10 rounded-3xl border border-white/5 bg-black/40 max-w-4xl mx-auto backdrop-blur-md">
                <p className="text-xl md:text-2xl text-[rgb(var(--light-gray-text))] font-light leading-relaxed">
                  Most tech companies sell you a shovel and wish you luck. We build the autonomous machines that dig the foundation while you sleep. Infinity X isn't just about finishing tasks; it's about constantly improving your business goals on its own.
                </p>
             </div>

             <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center">
                {[
                  { label: "Uptime", val: "99.99%" },
                  { label: "Latency", val: "<20ms" },
                  { label: "Encryption", val: "Kyber-1024" }
                ].map((stat, i) => (
                   <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/5">
                      <div className="text-2xl font-bold text-white mb-1">{stat.val}</div>
                      <div className="text-xs uppercase tracking-widest text-[#0066FF]">{stat.label}</div>
                   </div>
                ))}
             </div>

           </motion.div>
        </div>
      </div>
    </>
  );
};

export default TechnologyPage;
