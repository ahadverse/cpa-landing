'use client';

import { useEffect } from 'react';

interface Offer {
  _id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  affiliateLink: string;
  badge: 'HOT' | 'NEW' | null;
}

export default function OfferCard({ offer }: { offer: Offer }) {
  useEffect(() => {
    fetch('/api/analytics/impression', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offerId: offer._id }),
    });
  }, [offer._id]);

  const handleClick = async () => {
    await fetch('/api/analytics/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offerId: offer._id }),
    });
    window.open(offer.affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="relative">
        <img
          src={offer.imageUrl}
          alt={offer.title}
          className="w-full h-48 object-cover"
        />
        {offer.badge && (
          <span
            className={`absolute top-3 left-3 text-white text-xs font-bold px-2 py-1 rounded-full ${
              offer.badge === 'HOT' ? 'bg-[#E8002D]' : 'bg-green-500'
            }`}
          >
            {offer.badge}
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{offer.title}</h3>
        <p className="text-sm text-gray-500 mb-4 flex-1">{offer.subtitle}</p>
        <button
          onClick={handleClick}
          className="w-full bg-[#E8002D] hover:bg-[#c0001f] text-white font-semibold py-2.5 rounded-xl transition-colors duration-200 text-sm"
        >
          Claim Offer →
        </button>
      </div>
    </div>
  );
}
