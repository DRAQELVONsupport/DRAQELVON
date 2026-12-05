import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ComingSoon } from './components/ComingSoon';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AiConcierge } from './components/AiConcierge';
import { ProductDetailPage } from './components/ProductDetailPage';
import { InquiryModal } from './components/InquiryModal';
import { PRODUCTS } from './data/products';
import { Product } from './types';

function getProductSlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#product/')) {
    return hash.replace('#product/', '').trim() || null;
  }
  return null;
}

export default function App() {
  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(() =>
    getProductSlugFromHash()
  );
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);
  const [aiConciergeOpen, setAiConciergeOpen] = useState(false);

  const flagshipProduct = PRODUCTS.find((p) => !p.isPlaceholder) || PRODUCTS[0];
  const activeProduct = PRODUCTS.find((p) => p.slug === activeProductSlug) || null;

  useEffect(() => {
    const handleHashChange = () => {
      setActiveProductSlug(getProductSlugFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (activeProduct) {
      document.title = `${activeProduct.name} — DRAQELVON`;
    } else {
      document.title = "DRAQELVON — Engineering What's Next";
    }
  }, [activeProduct]);

  const openProductPage = useCallback((slug: string) => {
    setActiveProductSlug(slug);
    window.location.hash = `product/${slug}`;
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    if (activeProductSlug) {
      setActiveProductSlug(null);
      window.history.pushState(null, '', `#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeProductSlug]);

  const handleBackToCatalog = useCallback(() => {
    setActiveProductSlug(null);
    window.history.pushState(null, '', '#products');
    setTimeout(() => {
      const el = document.getElementById('products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  return (
    <div className="min-h-screen bg-[#060607] text-[#F5F5F7] font-sans selection:bg-[#E5C558] selection:text-[#060607]">
      <Navbar
        onNavigate={navigateToSection}
        onOpenAiConcierge={() => setAiConciergeOpen(true)}
      />

      <main>
        {activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            onBack={handleBackToCatalog}
            onInquire={(prod) => setInquiryProduct(prod)}
            onGoToWaitlist={() => navigateToSection('waitlist-signup')}
          />
        ) : (
          <>
            <Hero
              featuredProduct={flagshipProduct}
              onExploreProducts={() => navigateToSection('products')}
              onDiscoverAbout={() => navigateToSection('about')}
              onOpenProductPage={openProductPage}
            />

            <FeaturedProducts
              onOpenProductPage={openProductPage}
              onInquire={(prod) => setInquiryProduct(prod)}
              onScrollToWaitlist={() => navigateToSection('waitlist-signup')}
            />

            <ComingSoon onOpenProductPage={openProductPage} />

            <AboutSection />

            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenProductPage={openProductPage}
      />

      <InquiryModal
        product={inquiryProduct}
        onClose={() => setInquiryProduct(null)}
      />

      <AiConcierge
        isOpen={aiConciergeOpen}
        onClose={() => setAiConciergeOpen(false)}
      />
    </div>
  );
}
