import express, { Router, Request, Response } from 'express';
import Order from '../models/Order';
import User from '../models/User';
import Food from '../models/Food';

const router: Router = express.Router();

// Get dashboard stats
router.get('/dashboard', async (req: Request, res: Response) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$finalAmount' } } },
    ]);
    const todayOrders = await Order.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
    });

    res.json({
      totalOrders,
      totalUsers,
      totalRevenue: totalRevenue[0]?.total || 0,
      todayOrders,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard' });
  }
});

// Get all orders
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query: any = {};

    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((parseInt(page as string) - 1) * parseInt(limit as string))
      .limit(parseInt(limit as string));

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        total,
        page: parseInt(page as string),
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Add food item
router.post('/food/add', async (req: Request, res: Response) => {
  try {
    const food = new Food(req.body);
    await food.save();
    res.status(201).json({ message: 'Food added', food });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add food' });
  }
});

// Update food item
router.put('/food/:id', async (req: Request, res: Response) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: 'Food updated', food });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update food' });
  }
});

export default router;
