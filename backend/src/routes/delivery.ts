import express, { Router, Request, Response } from 'express';
import Order from '../models/Order';

const router: Router = express.Router();

// Get nearby orders for delivery
router.get('/nearby/:lat/:lng', async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.params;
    const radius = 5; // 5km radius

    const orders = await Order.find({
      status: { $in: ['confirmed', 'cooking', 'packing', 'out-for-delivery'] },
      'deliveryAddress.lat': {
        $gte: parseFloat(lat) - radius / 111,
        $lte: parseFloat(lat) + radius / 111,
      },
      'deliveryAddress.lng': {
        $gte: parseFloat(lng) - radius / 111,
        $lte: parseFloat(lng) + radius / 111,
      },
    }).limit(10);

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update delivery location
router.put('/:orderId/location', async (req: Request, res: Response) => {
  try {
    const { lat, lng } = req.body;
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // TODO: Calculate ETA based on location

    res.json({ message: 'Location updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update location' });
  }
});

export default router;
