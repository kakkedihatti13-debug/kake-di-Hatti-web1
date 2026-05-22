import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import http from 'http';
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import menuRoutes from './routes/menu';
import orderRoutes from './routes/orders';
import paymentRoutes from './routes/payments';
import loyaltyRoutes from './routes/loyalty';
import corporateRoutes from './routes/corporate';
import adminRoutes from './routes/admin';
import notificationRoutes from './routes/notifications';
import deliveryRoutes from './routes/delivery';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kakke-di-hatti')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log('❌ MongoDB Error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/loyalty', loyaltyRoutes);
app.use('/api/corporate', corporateRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/delivery', deliveryRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running 🔥' });
});

// WebSocket for real-time updates
io.on('connection', (socket) => {
  console.log('🔗 New user connected:', socket.id);

  socket.on('join-delivery', (orderId) => {
    socket.join(`delivery-${orderId}`);
  });

  socket.on('order-update', (data) => {
    io.to(`delivery-${data.orderId}`).emit('delivery-status', data);
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`\n🚀 KAKKE DI HATTI Backend Running on Port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}/api`);
  console.log(`💾 Database: ${process.env.MONGODB_URI}\n`);
});

export { io };
