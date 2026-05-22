import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  items: Array<{
    foodId: mongoose.Types.ObjectId;
    name: string;
    price: number;
    quantity: number;
    customization: string[];
  }>;
  totalAmount: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  finalAmount: number;
  status: 'pending' | 'confirmed' | 'cooking' | 'packing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  deliveryAddress: {
    address: string;
    lat: number;
    lng: number;
    phone: string;
  };
  estimatedDeliveryTime: Date;
  actualDeliveryTime?: Date;
  paymentMethod: 'upi' | 'card' | 'wallet';
  paymentStatus: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  specialInstructions?: string;
  driverId?: mongoose.Types.ObjectId;
  rating?: number;
  review?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        foodId: { type: Schema.Types.ObjectId, ref: 'Food' },
        name: String,
        price: Number,
        quantity: Number,
        customization: [String],
      },
    ],
    totalAmount: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cooking', 'packing', 'out-for-delivery', 'delivered', 'cancelled'],
      default: 'pending',
    },
    deliveryAddress: {
      address: String,
      lat: Number,
      lng: Number,
      phone: String,
    },
    estimatedDeliveryTime: Date,
    actualDeliveryTime: Date,
    paymentMethod: { type: String, enum: ['upi', 'card', 'wallet'] },
    paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    transactionId: String,
    specialInstructions: String,
    driverId: { type: Schema.Types.ObjectId, ref: 'Driver' },
    rating: { type: Number, min: 1, max: 5 },
    review: String,
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>('Order', orderSchema);
