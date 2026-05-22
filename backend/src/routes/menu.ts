import express, { Router, Request, Response } from 'express';
import Food from '../models/Food';

const router: Router = express.Router();

// Get all foods
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, search, sort = '-popular' } = req.query;

    let query: any = { isAvailable: true };

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search as string };
    }

    const foods = await Food.find(query).sort(sort).limit(50);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch menu' });
  }
});

// Get food by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ error: 'Food not found' });
    }
    res.json(food);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch food' });
  }
});

// Get recommendations
router.get('/recommendations/:userId', async (req: Request, res: Response) => {
  try {
    // TODO: Implement AI recommendation engine
    const recommendations = await Food.find({ popular: true }).limit(10);
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
});

export default router;
