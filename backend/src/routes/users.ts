import express, { Router, Request, Response } from 'express';
import User from '../models/User';

const router: Router = express.Router();

// Get user profile
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user profile
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).select('-password');
    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Add address
router.post('/:id/addresses', async (req: Request, res: Response) => {
  try {
    const { label, address, lat, lng } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          addresses: { label, address, lat, lng, isDefault: false },
        },
      },
      { new: true }
    );
    res.json({ message: 'Address added', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add address' });
  }
});

export default router;
