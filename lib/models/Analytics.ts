import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAnalytics extends Document {
  type: 'site_visit' | 'impression' | 'click';
  offerId: mongoose.Types.ObjectId | null;
  timestamp: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>({
  type: { type: String, enum: ['site_visit', 'impression', 'click'], required: true },
  offerId: { type: Schema.Types.ObjectId, ref: 'Offer', default: null },
  timestamp: { type: Date, default: Date.now },
});

const Analytics: Model<IAnalytics> =
  mongoose.models.Analytics || mongoose.model<IAnalytics>('Analytics', AnalyticsSchema);

export default Analytics;
