import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/mongodb';
import Offer from '@/lib/models/Offer';
import Analytics from '@/lib/models/Analytics';
import AdminClient from './AdminClient';

async function getAdminData() {
  await connectDB();

  const offers = await Offer.find({}).sort({ order: 1 }).lean();

  const totalVisits = await Analytics.countDocuments({ type: 'site_visit' });
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayVisits = await Analytics.countDocuments({ type: 'site_visit', timestamp: { $gte: todayStart } });

  const perOffer = await Promise.all(
    offers.map(async (offer) => {
      const impressions = await Analytics.countDocuments({ type: 'impression', offerId: offer._id });
      const clicks = await Analytics.countDocuments({ type: 'click', offerId: offer._id });
      const ctr = impressions > 0 ? parseFloat(((clicks / impressions) * 100).toFixed(2)) : 0;
      return { offerId: String(offer._id), title: offer.title, impressions, clicks, ctr };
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

  return {
    offers: offers.map((o) => ({ ...o, _id: String(o._id) })),
    summary: { totalVisits, todayVisits, perOffer, topCountries, topClickCountries },
  };
}

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;

  if (!token || token !== process.env.ADMIN_PASSWORD) {
    redirect('/admin/login');
  }

  const { offers, summary } = await getAdminData();

  return <AdminClient offers={offers as never} summary={summary} />;
}
