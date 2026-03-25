import { Router } from 'express';
import { db } from '../lib/db.js';
import { OrganizationService } from '../services/organization.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new OrganizationService(db);

// GET /api/organization — Public
router.get('/', async (_req, res) => {
  try {
    const org = await service.get();
    res.json(org);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch organization' });
  }
});

// PUT /api/organization — Admin
router.put('/', authMiddleware, async (req, res) => {
  try {
    const org = await service.upsert(req.body);
    res.json(org);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update organization' });
  }
});

export default router;
