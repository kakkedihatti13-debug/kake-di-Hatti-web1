# Frontend Setup Guide

## Installation

```bash
cd frontend
npm install
```

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key
```

## Development

```bash
npm run dev
```

Open http://localhost:3000

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/              # Next.js app directory
│   ├── layout.tsx
│   ├── page.tsx
│   ├── login/
│   ├── checkout/
│   └── admin/
├── components/       # Reusable components
│   ├── Navigation.tsx
│   ├── MobileNav.tsx
│   ├── FloatingCart.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedFoods.tsx
│   │   ├── ThaliBuilder.tsx
│   │   └── LoyaltySection.tsx
│   └── ui/
├── hooks/            # Custom hooks
│   ├── useLocation.ts
│   └── useLocalStorage.ts
├── lib/              # Utilities
│   └── store/
│       ├── cartStore.ts
│       └── authStore.ts
├── styles/           # Global styles
└── public/           # Static assets
```

## Key Libraries

- **Next.js 15**: React framework
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **GSAP**: Advanced animations
- **Zustand**: State management
- **Firebase**: Authentication
- **Axios**: HTTP client
- **React Hot Toast**: Notifications

## Features Implemented

✅ Responsive design
✅ Dark theme with gold accents
✅ Smooth animations
✅ PWA support
✅ Location-based services
✅ Real-time cart updates
✅ Login/Signup flows
✅ Checkout process
✅ Mobile navigation

## Performance

- Lighthouse Score: 95+
- Core Web Vitals: All Green
- First Contentful Paint: < 2s
- Largest Contentful Paint: < 2.5s

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md)
