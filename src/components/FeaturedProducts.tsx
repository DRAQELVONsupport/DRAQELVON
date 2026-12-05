import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES
} from '../data/products';
import { Product, ProductCategoryId, ProductStatus } from '../types';
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Layers,
  ChevronDown,
  ChevronUp,
  Bell
} from 'lucide-react';

interface FeaturedProductsProps {
  onOpenProductPage: (slug: string) => void;
  onInquire: (product: Product) => void;
  onScrollToWaitlist: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onOpenProductPage,
  onInquire,
  onScrollToWaitlist
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProductStatus>('All');
  const [showAllSlots, setShowAllSlots] = useState(false);

  const flagshipProduct = PRODUCTS.find((p) => !p.isPlaceholder) || PRODUCTS[0];

  const statusFilters: Array<'All' | ProductStatus> = [
    'All',
    'Released',
    'Coming Soon',
    'In Development',
    'Future Projects'
  ];

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchStatus = selectedStatus === 'All' || product.status === selectedStatus;
      return matchCategory && matchStatus;
    });
  }, [selectedCategory, selectedStatus]);

  const visibleCatalog = showAllSlots ? filteredCatalog : filteredCatalog.slice(0, 7);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PRODUCTS.length };
    for (const p of PRODUCTS) {
      counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
    }
    return counts;
  }, []);

  const getStatusLabelClass = (status: ProductStatus) => {
    switch (status) {
      case 'Released':
        return 'text-[#E5C558] font-semibold';
      case 'Coming Soon':
        return 'text-amber-300 font-medium';
      case 'In Development':
        return 'text-slate-300 font-medium';
      case 'Future Projects':
        return 'text-slate-400 font-medium';
    }
  };

  return (
    <section id="products" className="py-24 bg-[#090A0C] text-white px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 max-w-3xl"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C558]">
            <span>Product Showcase</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-slate-400 font-medium">Real Releases &amp; Expandable Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            Flagship Product &amp; Expanding Portfolio
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            DRAQELVON distinguishes transparently between live released software and upcoming product slots currently in planning or development.
          </p>
        </motion.div>

        {/* FLAGSHIP FEATURED SHOWCASE: AI Customer Growth Assistant (ACGA) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl overflow-hidden border border-[#E5C558]/30 bg-gradient-to-br from-[#13151B] via-[#0D0E12] to-[#08090B] shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy & Controls */}
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider">
                  <span className="text-[#E5C558] font-bold">First Released Product</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-slate-300">{flagshipProduct.categoryLabel}</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-emerald-400 font-semibold">Live Now</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                    {flagshipProduct.name}
                  </h3>
                  <p className="text-base sm:text-lg text-amber-200/90 font-medium">
                    {flagshipProduct.tagline}
                  </p>
                </div>

                <p className="text-slate-300 text-base leading-relaxed">
                  {flagshipProduct.shortDescription}
                </p>

                <ul className="space-y-3 pt-2">
                  {flagshipProduct.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#E5C558] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block">Availability</span>
                    <span className="text-sm font-semibold text-white">{flagshipProduct.status} — Public Web Platform</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Pricing</span>
                    <span className="text-sm font-semibold text-white">{flagshipProduct.pricingNote}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {flagshipProduct.websiteUrl && (
                    <a
                      href={flagshipProduct.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Visit Product</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProductPage(flagshipProduct.slug)}
                    className="flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquire(flagshipProduct)}
                    className="px-5 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full bg-[#060607] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10">
              <img
                src={flagshipProduct.image}
                alt={flagshipProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 text-xs text-slate-300 bg-[#060607]/80 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3">
                <span className="truncate font-mono text-[11px] text-slate-300">
                  {flagshipProduct.websiteUrl}
                </span>
                <span className="text-[#E5C558] font-semibold shrink-0">Official Release</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* EXPANDABLE PRODUCT CATALOG & FUTURE SLOTS */}
        <div className="space-y-8 pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <Layers className="w-3.5 h-3.5 text-[#E5C558]" aria-hidden="true" />
                <span>Product Directory</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                All Categories &amp; Expandable Product Slots
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Browse DRAQELVON&apos;s live release alongside structured placeholder slots reserved for upcoming, in-development, and future projects.
              </p>
            </div>

            {/* Status Filter Segmented Controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#111216] border border-white/10 rounded-lg self-start">
              {statusFilters.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedStatus === status
                      ? 'bg-[#E5C558] text-[#060607] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Expandable Category Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#181A20] border-[#E5C558]/60 text-white'
                      : 'bg-[#111216] border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-semibold truncate">{category.name}</div>
                  <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
                    {categoryCounts[category.id] || 0} {(categoryCounts[category.id] || 0) === 1 ? 'entry' : 'entries'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Catalog Grid */}
          {visibleCatalog.length === 0 ? (
            <div className="p-12 rounded-2xl border border-white/10 bg-[#111216] text-center space-y-3">
              <div className="text-base font-semibold text-white">No catalog entries match the selected filter.</div>
              <p className="text-sm text-slate-400">
                This category is prepared for future DRAQELVON releases. Reset filters to inspect all tracks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedStatus('All');
                }}
                className="px-4 py-2 text-xs font-semibold text-[#060607] bg-[#E5C558] rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCatalog.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35 }}
                  className={`rounded-2xl overflow-hidden border flex flex-col justify-between transition-colors duration-200 ${
                    item.isPlaceholder
                      ? 'bg-[#0D0E12] border-white/10 hover:border-white/25'
                      : 'bg-[#14161D] border-[#E5C558]/40 hover:border-[#E5C558]/70'
                  }`}
                >
                  <div>
                    {/* Visual Area */}
                    <div className="relative h-52 overflow-hidden bg-[#060607] border-b border-white/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105 ${
                          item.isPlaceholder ? 'opacity-75 grayscale-[25%]' : ''
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-transparent to-transparent opacity-80 pointer-events-none" />
                      {item.placeholderSlotCode && (
                        <div className="absolute bottom-3 left-4 text-[11px] font-mono text-slate-400">
                          {item.placeholderSlotCode}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className={getStatusLabelClass(item.status)}>{item.status}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-slate-400">{item.categoryLabel}</span>
                      </div>

                      <h4 className="text-xl font-bold text-white leading-snug">{item.name}</h4>
                      <p className="text-xs font-medium text-amber-200/80">{item.tagline}</p>
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                        {item.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProductPage(item.slug)}
                      className="text-xs font-medium text-slate-200 hover:text-[#E5C558] transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>{item.isPlaceholder ? 'View Slot Details' : 'Learn More'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {item.websiteUrl ? (
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#060607] bg-[#E5C558] hover:brightness-105 rounded-lg transition-all whitespace-nowrap shrink-0"
                      >
                        <span>Visit Product</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onScrollToWaitlist}
                        className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Bell className="w-3.5 h-3.5 text-[#E5C558]" aria-hidden="true" />
                        <span>Notify Me</span>
                      </button>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Expand / Collapse All Catalog Slots */}
          {filteredCatalog.length > 7 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllSlots((prev) => !prev)}
                className="flex items-center gap-2 px-6 py-3 text-xs font-semibold text-slate-200 bg-[#111216] hover:bg-[#181A20] border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {showAllSlots
                    ? 'Show Fewer Slots'
                    : `Expand Full Catalog (${filteredCatalog.length} Total Entries)`}
                </span>
                {showAllSlots ? (
                  <ChevronUp className="w-4 h-4 text-[#E5C558]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#E5C558]" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
