import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Analytics from '@/lib/models/Analytics';

export async function POST() {
  try {
    await connectDB();
    await Analytics.create({ type: 'site_visit', offerId: null });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record visit' }, { status: 500 });
  }
}
