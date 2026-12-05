import React, { useState } from 'react';
import { Product } from '../types';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface InquiryModalProps {
  product: Product | null;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ product, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!product) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please provide your name and email.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: product.name,
          ...formData
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.error || 'Submission error.');
      }
    } catch {
      setError('Unable to send inquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
    >
      <div className="relative w-full max-w-lg bg-[#111216] border border-white/15 rounded-2xl overflow-hidden shadow-2xl p-8 space-y-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 pr-8">
          <div className="text-xs font-semibold text-[#E5C558] uppercase tracking-wider">Product Inquiry</div>
          <h3 id="inquiry-modal-title" className="text-2xl font-bold text-white">{product.name}</h3>
          <p className="text-slate-400 text-sm">
            Send a direct inquiry to DRAQELVON regarding {product.name}.
          </p>
        </div>

        {success ? (
          <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
            <div className="w-11 h-11 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-lg font-bold text-white">Inquiry Received</div>
            <p className="text-slate-300 text-sm">
              Thank you. Your inquiry regarding {product.name} has been logged with the DRAQELVON team.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-xs font-semibold text-[#060607] bg-[#E5C558] rounded-lg cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="modal-name" className="block text-xs font-medium text-slate-300">Full Name *</label>
              <input
                id="modal-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="modal-email" className="block text-xs font-medium text-slate-300">Email Address *</label>
              <input
                id="modal-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="modal-company" className="block text-xs font-medium text-slate-300">Organization</label>
              <input
                id="modal-company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Optional"
                className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="modal-message" className="block text-xs font-medium text-slate-300">Inquiry Details</label>
              <textarea
                id="modal-message"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Questions, deployment goals, or early access interest..."
                className="w-full px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] resize-none"
              />
            </div>

            {error && <div className="text-rose-400 text-xs">{error}</div>}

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
  );
};
