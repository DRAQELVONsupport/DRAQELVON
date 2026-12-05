import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenAiConcierge: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenAiConcierge }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'coming-soon', label: 'Coming Soon' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#060607]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer group text-left"
          aria-label="DRAQELVON Home"
        >
          <span className="w-8 h-8 rounded-md bg-gradient-to-br from-[#E5C558] to-[#9A7B20] p-[1px] flex items-center justify-center shrink-0">
            <span className="w-full h-full bg-[#060607] rounded-[5px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-200">
              <span className="font-bold text-sm text-[#E5C558] group-hover:text-[#060607] transition-colors duration-200">
                D
              </span>
            </span>
          </span>
          <span className="text-base md:text-lg font-bold tracking-[0.2em] text-white whitespace-nowrap">
            DRAQELVON
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="relative py-1 text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#E5C558] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenAiConcierge}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>AI Concierge</span>
          </button>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAiConcierge}
            className="p-2.5 text-[#E5C558] bg-white/5 border border-white/10 rounded-lg cursor-pointer"
            aria-label="Open AI Concierge"
          >
            <Sparkles className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2.5 text-slate-200 hover:text-white cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0C0F] border-b border-white/10 px-6 py-5 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left text-base font-medium text-slate-200 hover:text-[#E5C558] py-2.5 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
