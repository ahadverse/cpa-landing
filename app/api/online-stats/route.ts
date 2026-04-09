import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import OnlineStats from '@/lib/models/OnlineStats';

function generateCounts() {
  const total = Math.floor(Math.random() * 900) + 1400;
  const weights = Array.from({ length: 6 }, () => Math.random());
  const sum = weights.reduce((a, b) => a + b, 0);
  const counts = weights.map((w) => Math.floor((w / sum) * total));
  const remainder = total - counts.reduce((a, b) => a + b, 0);
  counts[Math.floor(Math.random() * 6)] += remainder;
  const [men, women, granny, teen, ebony, japanese] = counts;
  return { total, men, women, granny, teen, ebony, japanese };
}

export async function GET() {
  try {
    await connectDB();

    const existing = await OnlineStats.findOne().sort({ updatedAt: -1 });
    const oneMinuteAgo = new Date(Date.now() - 60_000);

    // Return cached if updated within last minute
    if (existing && existing.updatedAt > oneMinuteAgo) {
      return NextResponse.json(existing);
    }

    // Generate new counts and upsert
    const data = generateCounts();
    const updated = await OnlineStats.findOneAndUpdate(
      {},
      { ...data, updatedAt: new Date() },
      { upsert: true, new: true }
    );

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch online stats' }, { status: 500 });
  }
}
