'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminModal from '../components/AdminModal';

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

interface PerOffer {
  offerId: string;
  title: string;
  impressions: number;
  clicks: number;
  ctr: number;
}

interface Summary {
  totalVisits: number;
  todayVisits: number;
  perOffer: PerOffer[];
}

interface Props {
  offers: Offer[];
  summary: Summary;
}

export default function AdminClient({ offers: initialOffers, summary }: Props) {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editOffer, setEditOffer] = useState<Offer | null>(null);
  const router = useRouter();

  const totalClicks = summary.perOffer.reduce((sum, o) => sum + o.clicks, 0);
  const totalImpressions = summary.perOffer.reduce((sum, o) => sum + o.impressions, 0);
  const avgCtr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this offer?')) return;
    const res = await fetch(`/api/offers/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setOffers(offers.filter((o) => o._id !== id));
    }
  };

  const handleToggleActive = async (offer: Offer) => {
    const res = await fetch(`/api/offers/${offer._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !offer.isActive }),
    });
    if (res.ok) {
      setOffers(offers.map((o) => (o._id === offer._id ? { ...o, isActive: !o.isActive } : o)));
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const handleSaved = () => {
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-950 text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Logout
        </button>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-10">
        {/* Stat Cards */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Visits', value: summary.totalVisits },
              { label: 'Today Visits', value: summary.todayVisits },
              { label: 'Total Clicks', value: totalClicks },
              { label: 'Avg CTR', value: `${avgCtr}%` },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{stat.label}</p>
                <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Analytics Table */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Analytics</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3">Offer</th>
                  <th className="px-5 py-3 text-right">Impressions</th>
                  <th className="px-5 py-3 text-right">Clicks</th>
                  <th className="px-5 py-3 text-right">CTR%</th>
                </tr>
              </thead>
              <tbody>
                {summary.perOffer.map((row) => (
                  <tr key={row.offerId} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-900">{row.title}</td>
                    <td className="px-5 py-3 text-right text-gray-600">{row.impressions}</td>
                    <td className="px-5 py-3 text-right text-gray-600">{row.clicks}</td>
                    <td className="px-5 py-3 text-right font-semibold text-[#E8002D]">{row.ctr}%</td>
                  </tr>
                ))}
                {summary.perOffer.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-gray-400">No data yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Offer Management */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Offers</h2>
            <button
              onClick={() => { setEditOffer(null); setModalOpen(true); }}
              className="bg-[#E8002D] hover:bg-[#c0001f] text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
            >
              + Add New Offer
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3">Offer</th>
                  <th className="px-5 py-3">Badge</th>
                  <th className="px-5 py-3 text-center">Active</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {offers.map((offer) => (
                  <tr key={offer._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={offer.imageUrl}
                          alt={offer.title}
                          className="w-12 h-8 object-cover rounded-lg flex-shrink-0"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{offer.title}</p>
                          <p className="text-xs text-gray-400">{offer.subtitle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {offer.badge ? (
                        <span
                          className={`text-white text-xs font-bold px-2 py-0.5 rounded-full ${
                            offer.badge === 'HOT' ? 'bg-[#E8002D]' : 'bg-green-500'
                          }`}
                        >
                          {offer.badge}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <button
                        onClick={() => handleToggleActive(offer)}
                        className={`relative inline-flex h-5 w-9 rounded-full transition-colors ${
                          offer.isActive ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 bg-white rounded-full shadow transform transition-transform mt-0.5 ${
                            offer.isActive ? 'translate-x-4' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => { setEditOffer(offer); setModalOpen(true); }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(offer._id)}
                          className="text-xs text-red-600 hover:text-red-800 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {offers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-gray-400">No offers yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {modalOpen && (
        <AdminModal
          offer={editOffer}
          onClose={() => setModalOpen(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
