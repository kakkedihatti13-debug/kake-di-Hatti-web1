import express, { Router, Request, Response } from 'express';
import Loyalty from '../models/Loyalty';
import User from '../models/User';

const router: Router = express.Router();

// Get loyalty details
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    let loyalty = await Loyalty.findOne({ userId: req.params.userId });

    if (!loyalty) {
      loyalty = new Loyalty({ userId: req.params.userId });
      await loyalty.save();
    }

    res.json(loyalty);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch loyalty' });
  }
});

// Redeem coins
router.post('/redeem', async (req: Request, res: Response) => {
  try {
    const { userId, coinsToRedeem } = req.body;

    const loyalty = await Loyalty.findOne({ userId });
    if (!loyalty) {
      return res.status(404).json({ error: 'Loyalty account not found' });
    }

    if (loyalty.kakkeCoins < coinsToRedeem) {
      return res.status(400).json({ error: 'Insufficient coins' });
    }

    loyalty.kakkeCoins -= coinsToRedeem;
    loyalty.transactions.push({
      type: 'redeem',
      amount: coinsToRedeem,
      description: `Redeemed ${coinsToRedeem} coins for discount`,
      date: new Date(),
    });

    await loyalty.save();

    const discount = coinsToRedeem * 0.5; // 1 coin = 0.50 rupees

    res.json({
      message: 'Coins redeemed successfully',
      remainingCoins: loyalty.kakkeCoins,
      discountAmount: discount,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to redeem coins' });
  }
});

// Get loyalty transactions
router.get('/:userId/transactions', async (req: Request, res: Response) => {
  try {
    const loyalty = await Loyalty.findOne({ userId: req.params.userId });
    if (!loyalty) {
      return res.status(404).json({ error: 'Loyalty not found' });
    }
    res.json(loyalty.transactions.slice(-20));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

export default router;
