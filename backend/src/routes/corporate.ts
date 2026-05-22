import express, { Router, Request, Response } from 'express';
import CorporateAccount from '../models/CorporateAccount';

const router: Router = express.Router();

interface CorporateRequest extends Request {
  body: {
    companyName: string;
    email: string;
    phone: string;
    gstNumber: string;
    address: string;
    adminId: string;
  };
}

// Create corporate account
router.post('/register', async (req: CorporateRequest, res: Response) => {
  try {
    const { companyName, email, phone, gstNumber, address, adminId } = req.body;

    if (!companyName || !email || !gstNumber || !adminId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const account = new CorporateAccount({
      companyName,
      email,
      phone,
      gstNumber,
      address,
      adminId,
    });

    await account.save();

    res.status(201).json({
      message: 'Corporate account created',
      account,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create corporate account' });
  }
});

// Get corporate account
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const account = await CorporateAccount.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    res.json(account);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch account' });
  }
});

// Add employees
router.post('/:id/add-employee', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, allowance } = req.body;
    const account = await CorporateAccount.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          employees: { name, email, phone, allowance },
        },
      },
      { new: true }
    );
    res.json({ message: 'Employee added', account });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add employee' });
  }
});

export default router;
