'use client';

import { useState, useEffect } from 'react';

interface OfferForm {
  title: string;
  subtitle: string;
  imageUrl: string;
  affiliateLink: string;
  badge: 'HOT' | 'NEW' | '';
  order: number;
  isActive: boolean;
}

interface Offer {
  _id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  affiliateLink: string;
  badge: 'HOT' | 'NEW' | null;
  order: number;
  isActive: boolean;
}

interface AdminModalProps {
  offer: Offer | null;
  onClose: () => void;
  onSaved: () => void;
}

const defaultForm: OfferForm = {
  title: '',
  subtitle: '',
  imageUrl: '',
  affiliateLink: '',
  badge: '',
  order: 0,
  isActive: true,
};

export default function AdminModal({ offer, onClose, onSaved }: AdminModalProps) {
  const [form, setForm] = useState<OfferForm>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (offer) {
      setForm({
        title: offer.title,
        subtitle: offer.subtitle,
        imageUrl: offer.imageUrl,
        affiliateLink: offer.affiliateLink,
        badge: offer.badge || '',
        order: offer.order,
        isActive: offer.isActive,
      });
    } else {
      setForm(defaultForm);
    }
  }, [offer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = { ...form, badge: form.badge || null };

    const res = await fetch(offer ? `/api/offers/${offer._id}` : '/api/offers', {
      method: offer ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      onSaved();
      onClose();
    } else {
      const data = await res.json();
      setError(data.error || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">{offer ? 'Edit Offer' : 'Add New Offer'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            required
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
          />
          <input
            type="url"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            required
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
          />
          <input
            type="url"
            placeholder="Affiliate Link"
            value={form.affiliateLink}
            onChange={(e) => setForm({ ...form, affiliateLink: e.target.value })}
            required
            className="border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
          />
          <div className="flex gap-3">
            <select
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value as 'HOT' | 'NEW' | '' })}
              className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
            >
              <option value="">No Badge</option>
              <option value="HOT">HOT</option>
              <option value="NEW">NEW</option>
            </select>
            <input
              type="number"
              placeholder="Order"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
              className="w-24 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8002D]"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 accent-[#E8002D]"
            />
            Active
          </label>

          {error && <p className="text-[#E8002D] text-sm">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#E8002D] hover:bg-[#c0001f] disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
            >
              {loading ? 'Saving...' : 'Save Offer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
