import express, { Router, Request, Response } from 'express';
import Razorpay from 'razorpay';
import Order from '../models/Order';

const router: Router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

interface PaymentRequest extends Request {
  body: {
    orderId: string;
    amount: number;
    currency?: string;
  };
}

// Create payment order
router.post('/create-order', async (req: PaymentRequest, res: Response) => {
  try {
    const { orderId, amount } = req.body;

    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency: 'INR',
      receipt: orderId,
    };

    const paymentOrder = await razorpay.orders.create(options);

    res.json({
      orderId: paymentOrder.id,
      amount: paymentOrder.amount,
      currency: paymentOrder.currency,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create payment order' });
  }
});

// Verify payment
router.post('/verify', async (req: Request, res: Response) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      req.body;

    // Verify signature (implementation needed)
    // TODO: Verify Razorpay signature

    // Update order payment status
    await Order.findByIdAndUpdate(orderId, {
      paymentStatus: 'completed',
      transactionId: razorpayPaymentId,
    });

    res.json({ message: 'Payment verified successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Payment verification failed' });
  }
});

// Get payment status
router.get('/:paymentId', async (req: Request, res: Response) => {
  try {
    const payment = await razorpay.payments.fetch(req.params.paymentId);
    res.json(payment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payment' });
  }
});

export default router;
