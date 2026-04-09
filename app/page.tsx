import OfferCard from "./components/OfferCard";
import VisitTracker from "./components/VisitTracker";
import OnlineUsers from "./components/OnlineUsers";
import connectDB from "@/lib/mongodb";
import Offer from "@/lib/models/Offer";

async function getOffers() {
  try {
    await connectDB();
    const offers = await Offer.find({ isActive: true }).sort({ order: 1 }).lean();
    return offers.map((o) => ({ ...o, _id: String(o._id) }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const offers = await getOffers();

  return (
    <>
      <VisitTracker />

      {/* Full-page background image with 10% dark overlay */}
      <div
        className='fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat'
        style={{
          backgroundImage:
            "url(https://meltingme.com/images/backgrounds/default/special/bg7_2.jpg)",
        }}
      >
        <div className='absolute inset-0 bg-black/10' />
      </div>

      <main className='min-h-screen text-white'>
        {/* Hero */}
        <section className='bg-black/60 backdrop-blur-xs  border-b border-white/10 py-20 px-4 text-center'>
          <p className='text-[#E8002D] uppercase tracking-widest text-sm font-semibold mb-3'>
            #1 Adult Dating Network
          </p>
          <h1 className='text-4xl md:text-6xl font-extrabold leading-tight mb-4'>
            Find Your Perfect Match
            <br className='hidden md:block' /> Tonight
          </h1>
          <p className='text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-8'>
            Thousands of real members waiting for you. Join for free and start
            connecting now.
          </p>
          <a
            href='#offers'
            className='inline-block bg-[#E8002D] hover:bg-[#c0001f] text-white font-bold px-8 py-4 rounded-full text-lg transition-colors duration-200 shadow-lg'
          >
            Browse Offers →
          </a>
        </section>

        {/* Online Users */}
        <OnlineUsers />

        {/* Offer Grid */}
        <section
          id='offers'
          className='relative border-t border-white/10 px-4 py-16'
          style={{
            backgroundImage:
              "url(https://meltingme.com/images/backgrounds/default/special/bg7_2.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className='absolute inset-0 bg-black/65 backdrop-blur-xs pointer-events-none' />
          <div className='relative z-10 max-w-6xl mx-auto'>
            <h2 className='text-2xl md:text-3xl font-bold text-center mb-2'>
              Top Offers For You
            </h2>
            <p className='text-center text-gray-300 mb-10'>
              Handpicked adult dating sites — updated daily
            </p>
            {offers.length === 0 ? (
              <p className='text-center text-gray-400 py-16'>
                No offers available right now. Check back soon.
              </p>
            ) : (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {offers.map(
                  (offer: {
                    _id: string;
                    title: string;
                    subtitle: string;
                    imageUrl: string;
                    affiliateLink: string;
                    badge: "HOT" | "NEW" | null;
                  }) => (
                    <OfferCard key={offer._id} offer={offer} />
                  ),
                )}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className='bg-black/60 backdrop-blur-md border-t border-white/10 text-gray-400 text-center py-6 px-4 text-xs'>
          <p>
            18+ Only &nbsp;|&nbsp; Affiliate Disclosure: This site contains
            affiliate links. We may earn a commission. &nbsp;|&nbsp; © 2025
          </p>
        </footer>
      </main>
    </>
  );
}
