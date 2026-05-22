import mongoose, { Schema, Document } from 'mongoose';

export interface ICorporateAccount extends Document {
  companyName: string;
  email: string;
  phone: string;
  gstNumber: string;
  address: string;
  adminId: mongoose.Types.ObjectId;
  employees: Array<{
    name: string;
    email: string;
    phone: string;
    allowance: number;
  }>;
  mealPlans: Array<{
    name: string;
    dailyBudget: number;
    deliveryTime: string;
    items: mongoose.Types.ObjectId[];
  }>;
  totalSpent: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const corporateSchema = new Schema<ICorporateAccount>(
  {
    companyName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    gstNumber: { type: String, required: true },
    address: { type: String, required: true },
    adminId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    employees: [
      {
        name: String,
        email: String,
        phone: String,
        allowance: Number,
      },
    ],
    mealPlans: [
      {
        name: String,
        dailyBudget: Number,
        deliveryTime: String,
        items: [{ type: Schema.Types.ObjectId, ref: 'Food' }],
      },
    ],
    totalSpent: { type: Number, default: 0 },
    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
  },
  { timestamps: true }
);

export default mongoose.model<ICorporateAccount>('CorporateAccount', corporateSchema);
