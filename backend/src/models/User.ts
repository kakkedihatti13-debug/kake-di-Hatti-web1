import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  password: string;
  firebaseUid: string;
  avatar: string;
  addresses: Array<{
    label: string;
    address: string;
    lat: number;
    lng: number;
    isDefault: boolean;
  }>;
  preferences: {
    allergies: string[];
    cuisine: string[];
    dietaryRestrictions: string[];
    spiceLevel: 'mild' | 'medium' | 'hot' | 'extra-hot';
  };
  loyaltyTier: 'silver' | 'gold' | 'platinum' | 'maharaja-elite';
  kakkeCoins: number;
  totalSpent: number;
  orderCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firebaseUid: { type: String, unique: true, sparse: true },
    avatar: { type: String, default: null },
    addresses: [
      {
        label: String,
        address: String,
        lat: Number,
        lng: Number,
        isDefault: Boolean,
      },
    ],
    preferences: {
      allergies: [String],
      cuisine: [String],
      dietaryRestrictions: [String],
      spiceLevel: { type: String, default: 'medium' },
    },
    loyaltyTier: { type: String, default: 'silver' },
    kakkeCoins: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
    orderCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

export default mongoose.model<IUser>('User', userSchema);
