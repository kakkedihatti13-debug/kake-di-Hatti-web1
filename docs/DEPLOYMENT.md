# Kakke Di Hatti - Deployment Guide

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account
- GitHub repository connected

### Steps

1. **Connect Repository**
   ```bash
   vercel --prod
   ```

2. **Configure Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://api.kakkedihatti.com
   NEXT_PUBLIC_FIREBASE_API_KEY=xxx
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=xxx
   NEXT_PUBLIC_RAZORPAY_KEY_ID=xxx
   ```

3. **Build Settings**
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. **Deploy**
   ```bash
   vercel --prod
   ```

## Backend Deployment (Railway)

### Prerequisites
- Railway account
- GitHub account

### Steps

1. **Create New Project**
   - Go to https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"

2. **Connect Repository**
   - Select `kake-di-Hatti-web1` repository
   - Select `/backend` as root directory

3. **Add Plugins**
   - Add MongoDB (Atlas cloud database)
   - Add Redis (for caching)

4. **Configure Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://...
   REDIS_URL=redis://...
   JWT_SECRET=your_secret_key
   RAZORPAY_KEY_ID=xxx
   RAZORPAY_KEY_SECRET=xxx
   WHATSAPP_ACCESS_TOKEN=xxx
   GOOGLE_MAPS_API_KEY=xxx
   ```

5. **Deploy**
   - Push to main branch
   - Railway automatically deploys

## Database Setup

### MongoDB Atlas

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to `.env` as `MONGODB_URI`

### Sample Collections to Create

```javascript
// Users
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'phone', 'password'],
    }
  }
});

// Foods
db.createCollection('foods');

// Orders
db.createCollection('orders');

// Loyalty
db.createCollection('loyalties');
```

## Performance Optimization

### Frontend
- ✅ Image optimization with Next.js
- ✅ Code splitting with dynamic imports
- ✅ PWA for offline support
- ✅ Lighthouse score: 95+

### Backend
- ✅ Redis caching layer
- ✅ Database indexing
- ✅ Load balancing with Railway
- ✅ API rate limiting

## Monitoring

### Vercel
- Analytics dashboard
- Real-time monitoring
- Error tracking

### Railway
- Resource usage monitoring
- Error logs
- Database metrics

## Scaling for 100K+ Users

### Database
- MongoDB Atlas: Scale to dedicated tier
- Implement sharding for large collections
- Add read replicas

### Backend
- Railway: Scale to Pro plan
- Horizontal scaling with multiple instances
- Load balancer in front

### Frontend
- Vercel Edge Network (automatic)
- CDN for static assets
- Image optimization

## API Rate Limiting

```typescript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // 100 requests per 15 minutes
});

app.use('/api/', limiter);
```

## Security

- ✅ HTTPS only
- ✅ CORS configured
- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Environment variables secured
- ✅ SQL injection prevention (Mongoose)
- ✅ XSS protection

## Backup Strategy

### Daily Backups
```bash
mongodump --uri="mongodb+srv://..." --out=./backup
```

### Weekly Backups to S3
- Automated via cron job
- Stored for 30 days

## CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy
on: [push]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: vercel --prod
      - name: Deploy to Railway
        run: railway up
```

## Support

- 📧 support@kakkedihatti.com
- 🐛 Bug reports: GitHub Issues
- 💬 Community: Discord
