import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Analytics from '@/lib/models/Analytics';
import Offer from '@/lib/models/Offer';

export async function GET() {
  try {
    await connectDB();

    const totalVisits = await Analytics.countDocuments({ type: 'site_visit' });

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayVisits = await Analytics.countDocuments({
      type: 'site_visit',
      timestamp: { $gte: todayStart },
    });

    const offers = await Offer.find({});

    const perOffer = await Promise.all(
      offers.map(async (offer) => {
        const impressions = await Analytics.countDocuments({ type: 'impression', offerId: offer._id });
        const clicks = await Analytics.countDocuments({ type: 'click', offerId: offer._id });
        const ctr = impressions > 0 ? parseFloat(((clicks / impressions) * 100).toFixed(2)) : 0;
        return { offerId: offer._id, title: offer.title, impressions, clicks, ctr };
      })
    );

    const topCountries = await Analytics.aggregate([
      { $match: { type: 'site_visit' } },
      { $group: { _id: '$country', visits: { $sum: 1 } } },
      { $sort: { visits: -1 } },
      { $limit: 10 },
    ]).then((rows) => rows.map((r) => ({ country: r._id as string, visits: r.visits as number })));

    const topClickCountries = await Analytics.aggregate([
      { $match: { type: 'click' } },
      { $group: { _id: '$country', clicks: { $sum: 1 } } },
      { $sort: { clicks: -1 } },
      { $limit: 10 },
    ]).then((rows) => rows.map((r) => ({ country: r._id as string, clicks: r.clicks as number })));

    return NextResponse.json({ totalVisits, todayVisits, perOffer, topCountries, topClickCountries });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch summary' }, { status: 500 });
  }
}
