# Kakke Di Hatti - Database Schema

## Collections Overview

### Users Collection
```typescript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String (unique),
  password: String (hashed),
  firebaseUid: String,
  avatar: String (URL),
  addresses: [
    {
      label: String,
      address: String,
      lat: Number,
      lng: Number,
      isDefault: Boolean
    }
  ],
  preferences: {
    allergies: [String],
    cuisine: [String],
    dietaryRestrictions: [String],
    spiceLevel: 'mild' | 'medium' | 'hot' | 'extra-hot'
  },
  loyaltyTier: 'silver' | 'gold' | 'platinum' | 'maharaja-elite',
  kakkeCoins: Number,
  totalSpent: Number,
  orderCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Foods Collection
```typescript
{
  _id: ObjectId,
  name: String (indexed),
  description: String,
  category: 'rotis' | 'rice' | 'paneer' | 'dal' | 'sabzi' | 'drinks' | 'desserts',
  price: Number,
  image: String (URL),
  rating: Number (0-5),
  reviews: Number,
  ingredients: [String],
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number
  },
  spiceLevel: 0-5,
  vegetarian: Boolean,
  vegan: Boolean,
  glutenFree: Boolean,
  allergens: [String],
  isAvailable: Boolean,
  discount: Number,
  popular: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: [
    {
      foodId: ObjectId (ref: Food),
      name: String,
      price: Number,
      quantity: Number,
      customization: [String]
    }
  ],
  totalAmount: Number,
  tax: Number,
  deliveryFee: Number,
  discount: Number,
  finalAmount: Number,
  status: 'pending' | 'confirmed' | 'cooking' | 'packing' | 'out-for-delivery' | 'delivered' | 'cancelled',
  deliveryAddress: {
    address: String,
    lat: Number,
    lng: Number,
    phone: String
  },
  estimatedDeliveryTime: Date,
  actualDeliveryTime: Date,
  paymentMethod: 'upi' | 'card' | 'wallet',
  paymentStatus: 'pending' | 'completed' | 'failed',
  transactionId: String,
  specialInstructions: String,
  driverId: ObjectId (ref: Driver),
  rating: Number,
  review: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Loyalty Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, unique),
  kakkeCoins: Number,
  tier: 'silver' | 'gold' | 'platinum' | 'maharaja-elite',
  transactions: [
    {
      type: 'earn' | 'redeem' | 'bonus' | 'expired',
      amount: Number,
      description: String,
      orderId: ObjectId (ref: Order),
      date: Date
    }
  ],
  lastTierUpgrade: Date,
  streakDays: Number,
  lastOrderDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Corporate Accounts Collection
```typescript
{
  _id: ObjectId,
  companyName: String,
  email: String (unique),
  phone: String,
  gstNumber: String,
  address: String,
  adminId: ObjectId (ref: User),
  employees: [
    {
      name: String,
      email: String,
      phone: String,
      allowance: Number
    }
  ],
  mealPlans: [
    {
      name: String,
      dailyBudget: Number,
      deliveryTime: String,
      items: [ObjectId]
    }
  ],
  totalSpent: Number,
  status: 'active' | 'inactive',
  createdAt: Date,
  updatedAt: Date
}
```

## Indexes for Performance

```javascript
// Users
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phone: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });

// Foods
db.foods.createIndex({ name: 'text', description: 'text' });
db.foods.createIndex({ category: 1 });
db.foods.createIndex({ popular: 1 });
db.foods.createIndex({ isAvailable: 1 });

// Orders
db.orders.createIndex({ userId: 1, createdAt: -1 });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ createdAt: -1 });

// Loyalty
db.loyalty.createIndex({ userId: 1 }, { unique: true });
```

## Data Relationships

```
Users
  ├── Orders (One-to-Many)
  ├── Loyalty (One-to-One)
  └── CorporateAccount (One-to-One)

Orders
  ├── Foods (Many-to-Many via items)
  └── Users (Many-to-One)

Foods
  └── Orders (Many-to-Many)

Loyalty
  └── Users (One-to-One)

CorporateAccount
  ├── Users (Many-to-One, admin)
  └── Foods (Many-to-Many, via mealPlans)
```

## Backup Strategy

All data backed up daily to:
- MongoDB Atlas automated backups (7 days retention)
- Weekly backups to AWS S3 (30 days retention)
- Monthly snapshots (1 year retention)
