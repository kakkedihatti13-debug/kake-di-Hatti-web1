# Backend Setup Guide

## Installation

```bash
cd backend
npm install
```

## Build TypeScript

```bash
npm run build
```

## Environment Variables

Create `.env`:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kakke-di-hatti
JWT_SECRET=your_secret_key
REDIS_URL=redis://localhost:6379
RAZORPAY_KEY_ID=xxx
RAZORPAY_KEY_SECRET=xxx
WHATSAPP_ACCESS_TOKEN=xxx
GOOGLE_MAPS_API_KEY=xxx
```

## Development

```bash
npm run dev
```

Server runs on http://localhost:5000

## Production

```bash
npm run build
npm start
```

## Project Structure

```
backend/
├── src/
│   ├── index.ts              # Entry point
│   ├── routes/               # API routes
│   │   ├── auth.ts
│   │   ├── menu.ts
│   │   ├── orders.ts
│   │   ├── payments.ts
│   │   ├── loyalty.ts
│   │   ├── corporate.ts
│   │   ├── delivery.ts
│   │   ├── admin.ts
│   │   ├── notifications.ts
│   │   └── users.ts
│   ├── models/               # Database models
│   │   ├── User.ts
│   │   ├── Food.ts
│   │   ├── Order.ts
│   │   ├── Loyalty.ts
│   │   └── CorporateAccount.ts
│   ├── services/             # External integrations
│   │   ├── whatsapp.ts
│   │   └── delivery.ts
│   ├── middleware/           # Custom middleware
│   ├── config/              # Configuration files
│   └── utils/               # Utility functions
├── dist/                     # Compiled JavaScript
└── tsconfig.json
```

## Database Models

- **User**: Customer accounts with addresses & preferences
- **Food**: Menu items with nutrition info
- **Order**: Order details with status tracking
- **Loyalty**: Rewards and tier system
- **CorporateAccount**: B2B meal plans

## API Endpoints

See [API.md](./API.md) for complete documentation.

## Services

### WhatsApp Integration
- Order notifications to restaurant
- Customer delivery updates
- Promotional messages

### Payment Processing
- Razorpay integration
- UPI support
- Wallet system

### Delivery Management
- Distance calculation
- ETA estimation
- Real-time tracking

## Scalability

- Horizontal scaling via load balancer
- Redis caching for performance
- MongoDB indexing for queries
- WebSocket for real-time updates

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md)
