import React from 'react';
import { ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenProductPage: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenProductPage }) => {
  return (
    <footer className="bg-[#050506] text-slate-400 py-16 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#E5C558] to-[#9A7B20] p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-[#050506] rounded-[5px] flex items-center justify-center">
                <span className="font-bold text-sm text-[#E5C558]">D</span>
              </div>
            </div>
            <span className="text-lg font-bold tracking-[0.2em] text-white">DRAQELVON</span>
          </div>
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Discover technology, products, and innovations designed to move the future forward.
          </p>
          <div className="text-xs text-slate-500">
            Pronounced: <span className="text-slate-300 font-medium">DRAK-el-von</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="md:col-span-3 space-y-3">
          <div className="text-xs font-semibold text-white uppercase tracking-wider">Navigation</div>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button type="button" onClick={() => onNavigate('hero')} className="hover:text-[#E5C558] transition-colors cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('products')} className="hover:text-[#E5C558] transition-colors cursor-pointer">
                Products
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('coming-soon')} className="hover:text-[#E5C558] transition-colors cursor-pointer">
                Coming Soon
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#E5C558] transition-colors cursor-pointer">
                About
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#E5C558] transition-colors cursor-pointer">
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Real Products & Pipeline */}
        <div className="md:col-span-4 space-y-3">
          <div className="text-xs font-semibold text-white uppercase tracking-wider">Products</div>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onOpenProductPage('ai-customer-growth-assistant')}
                className="text-slate-200 hover:text-[#E5C558] transition-colors cursor-pointer text-left"
              >
                AI Customer Growth Assistant (ACGA)
              </button>
            </li>
            <li>
              <a
                href="https://ai-customer-growth-assistant.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#E5C558] hover:underline"
              >
                <span>Visit ACGA Live Site</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </li>
            <li className="pt-2 text-xs text-slate-500">
              Additional products are in development and will be listed as released.
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>&copy; {new Date().getFullYear()} DRAQELVON. All rights reserved.</div>
        <div>Engineering What&apos;s Next.</div>
      </div>
    </footer>
  );
};
