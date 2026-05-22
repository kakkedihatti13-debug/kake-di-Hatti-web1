import express, { Router, Request, Response } from 'express';
import Order from '../models/Order';
import User from '../models/User';
import { sendOrderWhatsApp } from '../services/whatsapp';
import { calculateDeliveryFee } from '../services/delivery';

const router: Router = express.Router();

interface OrderRequest extends Request {
  body: {
    userId: string;
    items: any[];
    deliveryAddress: any;
    specialInstructions?: string;
    paymentMethod: string;
  };
  user?: any;
}

// Create order
router.post('/create', async (req: OrderRequest, res: Response) => {
  try {
    const { items, deliveryAddress, specialInstructions, paymentMethod } = req.body;
    const userId = req.user?.id || req.body.userId;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Calculate totals
    let totalAmount = 0;
    items.forEach((item: any) => {
      totalAmount += item.price * item.quantity;
    });

    const tax = Math.round(totalAmount * 0.05); // 5% tax
    const deliveryFee = calculateDeliveryFee(
      deliveryAddress.lat,
      deliveryAddress.lng
    );
    const finalAmount = totalAmount + tax + deliveryFee;

    // Create order
    const order = new Order({
      userId,
      items,
      totalAmount,
      tax,
      deliveryFee,
      finalAmount,
      deliveryAddress,
      specialInstructions,
      paymentMethod,
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60000), // 45 mins
    });

    await order.save();

    // Get user details
    const user = await User.findById(userId);

    // Send WhatsApp notification to restaurant
    await sendOrderWhatsApp({
      orderId: order._id.toString(),
      customerName: user?.name || 'Guest',
      customerPhone: user?.phone || deliveryAddress.phone,
      items: items.map((i: any) => `${i.quantity}x ${i.name}`).join(', '),
      address: deliveryAddress.address,
      lat: deliveryAddress.lat,
      lng: deliveryAddress.lng,
      totalAmount: finalAmount,
      specialInstructions,
    });

    // Update user loyalty
    if (user) {
      const coinsEarned = Math.floor(finalAmount / 100); // 1 coin per 100 rupees
      user.kakkeCoins += coinsEarned;
      user.totalSpent += finalAmount;
      user.orderCount += 1;

      // Update tier
      if (user.totalSpent >= 50000 && user.loyaltyTier !== 'maharaja-elite') {
        user.loyaltyTier = 'maharaja-elite';
      } else if (user.totalSpent >= 25000 && user.loyaltyTier !== 'platinum') {
        user.loyaltyTier = 'platinum';
      } else if (user.totalSpent >= 10000 && user.loyaltyTier !== 'gold') {
        user.loyaltyTier = 'gold';
      }

      await user.save();
    }

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: order._id,
        status: order.status,
        totalAmount: order.finalAmount,
        estimatedDeliveryTime: order.estimatedDeliveryTime,
      },
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user orders
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get order details
router.get('/:orderId', async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('items.foodId');
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status (for restaurant/driver)
router.put('/:orderId/status', async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );
    res.json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

export default router;
