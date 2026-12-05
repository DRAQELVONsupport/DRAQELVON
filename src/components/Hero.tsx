import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface HeroProps {
  featuredProduct: Product;
  onExploreProducts: () => void;
  onDiscoverAbout: () => void;
  onOpenProductPage: (slug: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredProduct,
  onExploreProducts,
  onDiscoverAbout,
  onOpenProductPage
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[88vh] flex flex-col justify-center bg-[#060607] text-white overflow-hidden py-16 md:py-24 px-6"
    >
      {/* Subtle radial obsidian illumination */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-[#E5C558]/10 via-[#E5C558]/3 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Headline & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-8"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#E5C558] font-semibold">
            <span>DRAQELVON</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-slate-400 font-medium">Technology & Software Systems</span>
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] text-balance">
              ENGINEERING{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-[#E5C558]">
                WHAT&apos;S NEXT.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-normal max-w-xl leading-relaxed">
              Discover technology, products, and innovations designed to move the future forward.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onExploreProducts}
              className="flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all duration-150 cursor-pointer group whitespace-nowrap shrink-0"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onDiscoverAbout}
              className="px-6 py-3.5 text-sm font-medium text-slate-200 bg-white/[0.04] border border-white/15 rounded-lg hover:bg-white/[0.09] hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              Discover DRAQELVON
            </button>
          </div>

          {/* Real, verifiable company highlight strip — no fabricated metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#E5C558] font-semibold">First Live Release</div>
              <div className="text-sm text-slate-200 mt-1 font-medium">AI Customer Growth Assistant</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Architecture</div>
              <div className="text-sm text-slate-200 mt-1 font-medium">Expandable Multi-Product Catalog</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Standard</div>
              <div className="text-sm text-slate-200 mt-1 font-medium">Built for Real-World Utility</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Cinematic Showcase of DRAQELVON's First Real Product */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#111216] shadow-2xl group">
            <div className="relative h-[380px] sm:h-[440px] lg:h-[490px] overflow-hidden bg-[#0B0C0F]">
              <motion.img
                style={{ y: imageParallaxY }}
                src="/src/assets/images/hero_draqelvon_acga_1796491234185.jpg"
                alt="DRAQELVON AI Customer Growth Assistant cinematic studio showcase"
                referrerPolicy="no-referrer"
                className="w-full h-[112%] -mt-[4%] object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/35 to-transparent pointer-events-none" />
            </div>

            {/* Bottom Showcase Bar */}
            <div className="p-6 bg-[#0B0C0F]/95 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="text-[#E5C558] font-semibold uppercase tracking-wider">Featured Release</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredProduct.status}</span>
                </div>
                <div className="text-lg font-bold text-white">{featuredProduct.name}</div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenProductPage(featuredProduct.slug)}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] rounded-lg border border-white/10 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                {featuredProduct.websiteUrl && (
                  <a
                    href={featuredProduct.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#060607] bg-[#E5C558] hover:brightness-105 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Visit Product</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
