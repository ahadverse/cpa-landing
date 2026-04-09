import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Offer from '@/lib/models/Offer';

export async function GET() {
  try {
    await connectDB();
    const offers = await Offer.find({ isActive: true }).sort({ order: 1 });
    return NextResponse.json(offers);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch offers' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const offer = await Offer.create(body);
    return NextResponse.json(offer, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create offer' }, { status: 500 });
  }
}
