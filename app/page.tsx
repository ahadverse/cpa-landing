import OfferCard from './components/OfferCard';
import VisitTracker from './components/VisitTracker';

async function getOffers() {
  try {
    const base = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${base}/api/offers`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const offers = await getOffers();

  return (
    <>
      <VisitTracker />
      <main className="min-h-screen bg-white text-gray-900">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white py-20 px-4 text-center">
          <p className="text-[#E8002D] uppercase tracking-widest text-sm font-semibold mb-3">
            #1 Adult Dating Network
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Find Your Perfect Match<br className="hidden md:block" /> Tonight
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-8">
            Thousands of real members waiting for you. Join for free and start connecting now.
          </p>
          <a
            href="#offers"
            className="inline-block bg-[#E8002D] hover:bg-[#c0001f] text-white font-bold px-8 py-4 rounded-full text-lg transition-colors duration-200 shadow-lg"
          >
            Browse Offers →
          </a>
        </section>

        {/* Trust Bar */}
        <section className="bg-gray-50 border-y border-gray-200 py-4 px-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10 text-sm font-medium text-gray-600">
            <span className="flex items-center gap-2">
              <span className="text-[#E8002D] text-lg">✓</span> 50,000+ Members
            </span>
            <span className="hidden sm:block text-gray-300">|</span>
            <span className="flex items-center gap-2">
              <span className="text-[#E8002D] text-lg">✓</span> 100% Verified
            </span>
            <span className="hidden sm:block text-gray-300">|</span>
            <span className="flex items-center gap-2">
              <span className="text-[#E8002D] text-lg">✓</span> Safe & Secure
            </span>
          </div>
        </section>

        {/* Offer Grid */}
        <section id="offers" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Top Offers For You</h2>
          <p className="text-center text-gray-500 mb-10">Handpicked adult dating sites — updated daily</p>
          {offers.length === 0 ? (
            <p className="text-center text-gray-400 py-16">No offers available right now. Check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {offers.map((offer: {
                _id: string;
                title: string;
                subtitle: string;
                imageUrl: string;
                affiliateLink: string;
                badge: 'HOT' | 'NEW' | null;
              }) => (
                <OfferCard key={offer._id} offer={offer} />
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="bg-gray-950 text-gray-500 text-center py-6 px-4 text-xs">
          <p>
            18+ Only &nbsp;|&nbsp; Affiliate Disclosure: This site contains affiliate links. We may earn a commission.
            &nbsp;|&nbsp; © 2025
          </p>
        </footer>
      </main>
    </>
  );
}
