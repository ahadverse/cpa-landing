import { NextRequest, NextResponse } from 'next/server';
import { createHash } from 'crypto';
import connectDB from '@/lib/mongodb';
import Analytics from '@/lib/models/Analytics';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
    const country = request.headers.get('x-vercel-ip-country') ?? 'Unknown';
    const city = request.headers.get('x-vercel-ip-city') ?? 'Unknown';
    const region = request.headers.get('x-vercel-ip-country-region') ?? 'Unknown';
    const hashedIp = createHash('sha256').update(ip).digest('hex');

    const { offerId } = await request.json();
    await Analytics.create({ type: 'impression', offerId: offerId || null, country, city, region, ip: hashedIp });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record impression' }, { status: 500 });
  }
}
