'use client';

import { useRef } from 'react';

interface Offer {
  _id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  affiliateLink: string;
  badge: 'HOT' | 'NEW' | null;
}

export default function OfferCard({ offer }: { offer: Offer }) {
  const impressed = useRef(false);

  const handleHover = () => {
    if (impressed.current) return;
    impressed.current = true;
    fetch('/api/analytics/impression', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offerId: offer._id }),
    });
  };

  const handleClick = async () => {
    await fetch('/api/analytics/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offerId: offer._id }),
    });
    window.open(offer.affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="group relative flex flex-row rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
      style={{
        background: 'linear-gradient(135deg, #1a0010 0%, #2d0020 100%)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
      }}
      onClick={handleClick}
      onMouseEnter={handleHover}
    >
      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1.5px #E8002D, 0 0 28px 4px rgba(232,0,45,0.2)' }}
      />

      {/* Left — Image */}
      <div className="relative w-32 sm:w-36 flex-shrink-0 overflow-hidden">
        <img
          src={offer.imageUrl}
          alt={offer.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Right-side edge fade only */}
        <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-r from-transparent to-[#1a0010]" />

        {/* Badge */}
        {offer.badge && (
          <span
            className={`absolute top-2.5 left-2.5 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full tracking-wider shadow-lg ${
              offer.badge === 'HOT'
                ? 'bg-gradient-to-r from-[#E8002D] to-[#ff4d6d]'
                : 'bg-gradient-to-r from-purple-600 to-pink-500'
            }`}
          >
            {offer.badge === 'HOT' ? '🔥 HOT' : '✨ NEW'}
          </span>
        )}
      </div>

      {/* Right — Content */}
      <div className="flex flex-col flex-1 px-4 py-4 min-w-0">
        {/* Online pill */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
          </span>
          <span className="text-green-400 text-[10px] font-semibold tracking-wide uppercase">Members Online</span>
        </div>

        <h3 className="text-white font-bold text-sm sm:text-base leading-tight mb-1 group-hover:text-[#ff4d6d] transition-colors duration-200 truncate">
          {offer.title}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2 flex-1">
          {offer.subtitle}
        </p>

        {/* CTA */}
        <button
          className="w-full relative overflow-hidden text-white font-bold py-2 rounded-xl text-xs tracking-wide transition-all duration-200"
          style={{ background: 'linear-gradient(90deg, #E8002D, #ff4d6d)' }}
        >
          <span className="relative z-10">Join Free Now →</span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </button>
      </div>
    </div>
  );
}
