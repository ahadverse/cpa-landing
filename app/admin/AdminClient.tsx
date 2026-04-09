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

interface TopCountry {
  country: string;
  visits: number;
}

interface TopClickCountry {
  country: string;
  clicks: number;
}

interface Summary {
  totalVisits: number;
  todayVisits: number;
  perOffer: PerOffer[];
  topCountries: TopCountry[];
  topClickCountries: TopClickCountry[];
}

interface Props {
  offers: Offer[];
  summary: Summary;
}

type Tab = 'dashboard' | 'offers';

const NAV: { key: Tab; label: string; icon: string }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: '▦' },
  { key: 'offers',    label: 'Offers',    icon: '🎁' },
];

export default function AdminClient({ offers: initialOffers, summary }: Props) {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editOffer, setEditOffer] = useState<Offer | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const totalClicks      = summary.perOffer.reduce((s, o) => s + o.clicks, 0);
  const totalImpressions = summary.perOffer.reduce((s, o) => s + o.impressions, 0);
  const avgCtr           = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this offer?')) return;
    const res = await fetch(`/api/offers/${id}`, { method: 'DELETE' });
    if (res.ok) setOffers(offers.filter((o) => o._id !== id));
  };

  const handleToggleActive = async (offer: Offer) => {
    const res = await fetch(`/api/offers/${offer._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !offer.isActive }),
    });
    if (res.ok) setOffers(offers.map((o) => (o._id === offer._id ? { ...o, isActive: !o.isActive } : o)));
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const STAT_CARDS = [
    { label: 'Total Visits',  value: summary.totalVisits, icon: '👁',  color: '#3b82f6' },
    { label: 'Today Visits',  value: summary.todayVisits, icon: '📅',  color: '#22c55e' },
    { label: 'Total Clicks',  value: totalClicks,         icon: '🖱',  color: '#f97316' },
    { label: 'Avg CTR',       value: `${avgCtr}%`,        icon: '📈',  color: '#E8002D' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-gray-950 flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>

        <div className="px-6 py-5 border-b border-white/10">
          <p className="text-white font-extrabold text-lg"><span className="text-[#E8002D]">Adult</span>Admin</p>
          <p className="text-gray-500 text-xs mt-0.5">Management Panel</p>
        </div>

        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {NAV.map(({ key, label, icon }) => (
            <button key={key}
              onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left
                ${activeTab === key ? 'bg-[#E8002D] text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <span>{icon}</span>{label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all">
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* ── Main ─────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-gray-500 text-xl" onClick={() => setSidebarOpen(true)}>☰</button>
            <h2 className="text-base font-bold text-gray-900 capitalize">
              {NAV.find((n) => n.key === activeTab)?.label}
            </h2>
          </div>
          <span className="text-xs text-gray-400 hidden sm:block">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </span>
        </header>

        <main className="flex-1 px-4 sm:px-6 py-6 flex flex-col gap-6 overflow-auto">

          {/* ════════════ DASHBOARD ════════════ */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stat cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {STAT_CARDS.map((s) => (
                  <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: `${s.color}18` }}>
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{s.label}</p>
                      <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Analytics table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900">Offer Analytics</h3>
                </div>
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
                      <tr key={row.offerId} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-5 py-3 font-medium text-gray-900">{row.title}</td>
                        <td className="px-5 py-3 text-right text-gray-600">{row.impressions}</td>
                        <td className="px-5 py-3 text-right text-gray-600">{row.clicks}</td>
                        <td className="px-5 py-3 text-right font-semibold text-[#E8002D]">{row.ctr}%</td>
                      </tr>
                    ))}
                    {summary.perOffer.length === 0 && (
                      <tr><td colSpan={4} className="px-5 py-8 text-center text-gray-400">No data yet</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Countries tables side by side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Visits by country */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
                  <div className="px-5 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-900">Top Countries — Visits</h3>
                  </div>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 text-left text-gray-500 text-xs uppercase tracking-wide">
                        <th className="px-5 py-3">Country</th>
                        <th className="px-5 py-3 text-right">Visits</th>
                        <th className="px-5 py-3 text-right">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summary.topCountries.map((row) => (
                        <tr key={row.country} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="px-5 py-3 font-medium text-gray-900">{row.country}</td>
                          <td className="px-5 py-3 text-right text-gray-600">{row.visits}</td>
                          <td className="px-5 py-3 text-right font-semibold text-gray-700">
                            {summary.totalVisits > 0 ? ((row.visits / summary.totalVisits) * 100).toFixed(1) : '0.0'}%
                          </td>
                        </tr>
                      ))}
                      {summary.topCountries.length === 0 && (
                        <tr><td colSpan={3} className="px-5 py-8 text-center text-gray-400">No data yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Clicks by country */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
                  <div className="px-5 py-4 border-b border-gray-100">
                    <h3 className="text-sm font-bold text-gray-900">Top Countries — Clicks</h3>
                  </div>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 text-left text-gray-500 text-xs uppercase tracking-wide">
                        <th className="px-5 py-3">Country</th>
                        <th className="px-5 py-3 text-right">Clicks</th>
                        <th className="px-5 py-3 text-right">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summary.topClickCountries.map((row) => (
                        <tr key={row.country} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="px-5 py-3 font-medium text-gray-900">{row.country}</td>
                          <td className="px-5 py-3 text-right text-gray-600">{row.clicks}</td>
                          <td className="px-5 py-3 text-right font-semibold text-[#E8002D]">
                            {totalClicks > 0 ? ((row.clicks / totalClicks) * 100).toFixed(1) : '0.0'}%
                          </td>
                        </tr>
                      ))}
                      {summary.topClickCountries.length === 0 && (
                        <tr><td colSpan={3} className="px-5 py-8 text-center text-gray-400">No data yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </div>
            </>
          )}

          {/* ════════════ OFFERS ════════════ */}
          {activeTab === 'offers' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Manage Offers</h3>
                <button
                  onClick={() => { setEditOffer(null); setModalOpen(true); }}
                  className="bg-[#E8002D] hover:bg-[#c0001f] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  + Add New Offer
                </button>
              </div>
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
                    <tr key={offer._id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={offer.imageUrl} alt={offer.title} className="w-12 h-8 object-cover rounded-lg flex-shrink-0" />
                          <div>
                            <p className="font-medium text-gray-900">{offer.title}</p>
                            <p className="text-xs text-gray-400">{offer.subtitle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        {offer.badge
                          ? <span className={`text-white text-xs font-bold px-2 py-0.5 rounded-full ${offer.badge === 'HOT' ? 'bg-[#E8002D]' : 'bg-green-500'}`}>{offer.badge}</span>
                          : <span className="text-gray-400">—</span>}
                      </td>
                      <td className="px-5 py-3 text-center">
                        <button onClick={() => handleToggleActive(offer)}
                          className={`relative inline-flex h-5 w-9 rounded-full transition-colors ${offer.isActive ? 'bg-green-500' : 'bg-gray-300'}`}>
                          <span className={`inline-block h-4 w-4 bg-white rounded-full shadow transform transition-transform mt-0.5 ${offer.isActive ? 'translate-x-4' : 'translate-x-0.5'}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => { setEditOffer(offer); setModalOpen(true); }}
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(offer._id)}
                            className="text-xs text-red-600 hover:text-red-800 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {offers.length === 0 && (
                    <tr><td colSpan={4} className="px-5 py-8 text-center text-gray-400">No offers yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

        </main>
      </div>

      {modalOpen && (
        <AdminModal offer={editOffer} onClose={() => setModalOpen(false)} onSaved={() => router.refresh()} />
      )}
    </div>
  );
}
