import React, { useState } from 'react';
import { Send, CheckCircle2, Globe, ExternalLink } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    department: 'AI Customer Growth Assistant (ACGA)',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: formData.department,
          ...formData
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMessage(data.message || 'Your inquiry has been received.');
        setFormData({
          name: '',
          email: '',
          company: '',
          department: 'AI Customer Growth Assistant (ACGA)',
          message: ''
        });
      } else {
        setErrorMessage(data.error || 'Submission failed.');
      }
    } catch {
      setErrorMessage('Unable to send inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#060607] text-white px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="text-xs font-semibold text-[#E5C558] uppercase tracking-[0.2em]">
            Contact DRAQELVON
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
            Connect With Us.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Have questions about the AI Customer Growth Assistant (ACGA), product collaborations, or upcoming DRAQELVON releases? Send us a message directly.
          </p>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#E5C558]/10 border border-[#E5C558]/25 flex items-center justify-center text-[#E5C558] shrink-0 mt-0.5">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-semibold text-white">Live Product Platform</div>
                <a
                  href="https://ai-customer-growth-assistant.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#E5C558] hover:underline break-all"
                >
                  <span>ai-customer-growth-assistant.onrender.com</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 bg-[#111216] border border-white/15 rounded-2xl p-8 sm:p-10">
          {successMessage ? (
            <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-white">Inquiry Received</h3>
              <p className="text-slate-300 text-sm">{successMessage}</p>
              <button
                type="button"
                onClick={() => setSuccessMessage('')}
                className="px-6 py-2.5 text-xs font-semibold text-[#060607] bg-[#E5C558] rounded-lg cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-company" className="block text-xs font-medium text-slate-300">
                    Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Optional"
                    className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
                  >
                    <option value="AI Customer Growth Assistant (ACGA)">AI Customer Growth Assistant (ACGA)</option>
                    <option value="Upcoming Products & Roadmap">Upcoming Products &amp; Roadmap</option>
                    <option value="General Business Inquiry">General Business Inquiry</option>
                    <option value="Partnership">Partnership</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share how we can assist you..."
                  className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors resize-none"
                />
              </div>

              {errorMessage && <div className="text-rose-400 text-xs">{errorMessage}</div>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-[#060607] bg-gradient-to-r from-[#E5C558] to-[#C9A63B] rounded-lg hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
