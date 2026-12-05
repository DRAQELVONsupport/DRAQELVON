import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/products';
import { Bell, CheckCircle2, ArrowRight } from 'lucide-react';

interface ComingSoonProps {
  onOpenProductPage: (slug: string) => void;
}

export const ComingSoon: React.FC<ComingSoonProps> = ({ onOpenProductPage }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const upcomingSlots = PRODUCTS.filter((p) => p.isPlaceholder).slice(0, 6);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setEmail('');
      } else {
        setErrorMessage(data.error || 'Subscription failed. Please try again.');
      }
    } catch {
      setErrorMessage('Unable to register right now. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="coming-soon" className="py-24 bg-[#060607] text-white px-6 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="text-xs font-semibold tracking-[0.2em] text-[#E5C558] uppercase">
            Product Pipeline
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            Coming Soon &amp; Future Development
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            DRAQELVON is built for continuous expansion. Below are reserved slots for products currently in planning or development—distinctly labeled until official release details are published.
          </p>
        </motion.div>

        {/* Teaser Placeholder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingSlots.map((slot) => (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl overflow-hidden border border-white/10 bg-[#111216] hover:border-white/25 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-[#08090B] border-b border-white/10">
                  <img
                    src={slot.image}
                    alt={`${slot.name} visual placeholder`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111216] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 text-[11px] font-bold tracking-[0.15em] uppercase text-[#E5C558]">
                    {slot.status}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{slot.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{slot.placeholderSlotCode}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{slot.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {slot.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-500">Specifications Pending</span>
                <button
                  type="button"
                  onClick={() => onOpenProductPage(slot.slug)}
                  className="flex items-center gap-1.5 text-slate-200 hover:text-[#E5C558] font-medium transition-colors cursor-pointer"
                >
                  <span>View Slot</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Notification Signup Area */}
        <div
          id="waitlist-signup"
          className="max-w-2xl mx-auto rounded-2xl bg-[#111216] border border-[#E5C558]/30 p-8 sm:p-10 text-center space-y-6"
        >
          <div className="w-11 h-11 rounded-xl bg-[#E5C558]/10 border border-[#E5C558]/30 flex items-center justify-center mx-auto text-[#E5C558]">
            <Bell className="w-5 h-5" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">Launch Announcements</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Register your email to be notified when DRAQELVON announces and releases new products.
            </p>
          </div>

          {submitted ? (
            <div className="flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Subscribed. You will receive official DRAQELVON release updates.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                {loading ? 'Registering...' : 'Notify Me'}
              </button>
            </form>
          )}
          {errorMessage && <div className="text-rose-400 text-xs">{errorMessage}</div>}
        </div>
      </div>
    </section>
  );
};
