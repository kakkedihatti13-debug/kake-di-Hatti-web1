import mongoose, { Schema, Document } from 'mongoose';

export interface IFood extends Document {
  name: string;
  description: string;
  category: 'rotis' | 'rice' | 'paneer' | 'dal' | 'sabzi' | 'drinks' | 'desserts';
  price: number;
  image: string;
  rating: number;
  reviews: number;
  ingredients: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  spiceLevel: 0 | 1 | 2 | 3 | 4 | 5;
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
  allergens: string[];
  isAvailable: boolean;
  discount?: number;
  popular: boolean;
  createdAt: Date;
}

const foodSchema = new Schema<IFood>(
  {
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    category: { type: String, required: true, enum: ['rotis', 'rice', 'paneer', 'dal', 'sabzi', 'drinks', 'desserts'] },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    ingredients: [String],
    nutrition: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
      fiber: Number,
    },
    spiceLevel: { type: Number, min: 0, max: 5, default: 2 },
    vegetarian: { type: Boolean, default: true },
    vegan: { type: Boolean, default: false },
    glutenFree: { type: Boolean, default: false },
    allergens: [String],
    isAvailable: { type: Boolean, default: true },
    discount: { type: Number, default: 0 },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IFood>('Food', foodSchema);
