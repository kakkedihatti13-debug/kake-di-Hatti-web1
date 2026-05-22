import mongoose, { Schema, Document } from 'mongoose';

export interface ILoyalty extends Document {
  userId: mongoose.Types.ObjectId;
  kakkeCoins: number;
  tier: 'silver' | 'gold' | 'platinum' | 'maharaja-elite';
  transactions: Array<{
    type: 'earn' | 'redeem' | 'bonus' | 'expired';
    amount: number;
    description: string;
    orderId?: mongoose.Types.ObjectId;
    date: Date;
  }>;
  lastTierUpgrade?: Date;
  streakDays: number;
  lastOrderDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const loyaltySchema = new Schema<ILoyalty>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    kakkeCoins: { type: Number, default: 0 },
    tier: { type: String, default: 'silver', enum: ['silver', 'gold', 'platinum', 'maharaja-elite'] },
    transactions: [
      {
        type: { type: String, enum: ['earn', 'redeem', 'bonus', 'expired'] },
        amount: Number,
        description: String,
        orderId: { type: Schema.Types.ObjectId, ref: 'Order' },
        date: { type: Date, default: Date.now },
      },
    ],
    lastTierUpgrade: Date,
    streakDays: { type: Number, default: 0 },
    lastOrderDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model<ILoyalty>('Loyalty', loyaltySchema);
