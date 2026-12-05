import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Mail,
  Bell
} from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onInquire: (product: Product) => void;
  onGoToWaitlist: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onInquire,
  onGoToWaitlist
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImage = gallery[activeImageIndex] || product.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#060607] text-white py-12 px-6"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#E5C558] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Products</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Products</span>
            <span aria-hidden="true">/</span>
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">{product.shortTitle || product.name}</span>
          </div>
        </div>

        {/* Cinematic Product Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Gallery / Visual Presentation */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#111216] aspect-[16/10]">
              <img
                src={currentImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-4">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-28 h-20 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#E5C558] opacity-100'
                        : 'border-white/15 opacity-60 hover:opacity-90'
                    }`}
                    aria-label={`View gallery image ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Summary & Primary Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#111216] border border-white/10 rounded-2xl p-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider">
                <span className="text-[#E5C558] font-bold">{product.status}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-slate-400">{product.categoryLabel}</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                  {product.name}
                </h1>
                <p className="text-base text-amber-200/90 font-medium">
                  {product.tagline}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {product.shortDescription}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Availability</span>
                  <span className="text-white font-semibold">{product.status}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Pricing &amp; Plans</span>
                  <span className="text-white font-medium text-right">{product.pricingNote}</span>
                </div>
                {product.websiteUrl && (
                  <div className="flex justify-between text-sm gap-4">
                    <span className="text-slate-400 shrink-0">Live Website</span>
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5C558] hover:underline truncate font-mono text-xs self-center"
                    >
                      {product.websiteUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              {product.websiteUrl ? (
                <a
                  href={product.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all"
                >
                  <span>Visit Product</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onGoToWaitlist}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  <Bell className="w-4 h-4" aria-hidden="true" />
                  <span>Request Launch Notification</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onInquire(product)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#E5C558]" aria-hidden="true" />
                <span>Send Product Inquiry</span>
              </button>
            </div>
          </div>
        </div>

        {/* Overview & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-white/10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C558]">
              Overview
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {product.overview}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C558]">
              {product.isPlaceholder ? 'Catalog Slot Readiness' : 'Key Highlights'}
            </h2>
            <ul className="space-y-3">
              {product.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#111216] border border-white/10"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#E5C558] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="space-y-5 pt-8 border-t border-white/10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C558]">
            Product Details &amp; Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specs.map((spec, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#111216] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <span className="text-xs uppercase tracking-wider text-slate-400">{spec.label}</span>
                <span className="text-sm font-medium text-white break-all sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
