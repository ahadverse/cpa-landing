import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Analytics from '@/lib/models/Analytics';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const { offerId } = await request.json();
    await Analytics.create({ type: 'impression', offerId: offerId || null });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record impression' }, { status: 500 });
  }
}
