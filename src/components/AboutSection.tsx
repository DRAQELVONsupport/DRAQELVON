import React from 'react';
import { motion } from 'motion/react';
import { Layers, ShieldCheck, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#090A0C] text-white px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E5C558] uppercase tracking-[0.2em]">
              <span>About DRAQELVON</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-slate-400 font-medium">Pronounced DRAK-el-von</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
              Focused Engineering for Practical Progress.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              DRAQELVON is a technology company dedicated to designing and building modern software and intelligent products that help organizations operate with greater clarity, speed, and capability.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Beginning with the release of the AI Customer Growth Assistant (ACGA), DRAQELVON takes a disciplined, product-first approach—shipping real solutions while structuring an expandable roadmap for future software, automation, and computing initiatives.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#111216] relative group">
              <img
                src="/src/assets/images/draqelvon_rd_studio_1796491235164.jpg"
                alt="DRAQELVON minimalist architectural studio environment"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-xs bg-[#060607]/80 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3">
                <span className="text-[#E5C558] font-semibold uppercase tracking-wider">DRAQELVON</span>
                <span className="text-slate-300">Engineering What&apos;s Next</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10">
          <div className="p-8 rounded-2xl bg-[#111216] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-[#E5C558]/10 border border-[#E5C558]/30 flex items-center justify-center text-[#E5C558]">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white">Real Product Focus</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every published DRAQELVON release is backed by live, usable technology rather than speculative claims.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#111216] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-[#E5C558]/10 border border-[#E5C558]/30 flex items-center justify-center text-[#E5C558]">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white">Modular Expansion</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our product ecosystem is architected to grow methodically across AI intelligence, workflow automation, and future platforms.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#111216] border border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-[#E5C558]/10 border border-[#E5C558]/30 flex items-center justify-center text-[#E5C558]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white">Design Precision</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Clean interfaces, thoughtful architecture, and clear communication define every product experience we build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
