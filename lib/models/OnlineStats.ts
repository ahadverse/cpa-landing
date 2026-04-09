import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOnlineStats extends Document {
  total: number;
  men: number;
  women: number;
  granny: number;
  teen: number;
  ebony: number;
  japanese: number;
  updatedAt: Date;
}

const OnlineStatsSchema = new Schema<IOnlineStats>(
  {
    total:    { type: Number, required: true },
    men:      { type: Number, required: true },
    women:    { type: Number, required: true },
    granny:   { type: Number, required: true },
    teen:     { type: Number, required: true },
    ebony:    { type: Number, required: true },
    japanese: { type: Number, required: true },
  },
  { timestamps: true }
);

const OnlineStats: Model<IOnlineStats> =
  mongoose.models.OnlineStats || mongoose.model<IOnlineStats>('OnlineStats', OnlineStatsSchema);

export default OnlineStats;
