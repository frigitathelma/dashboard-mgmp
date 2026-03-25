import { Router } from 'express';
import { db } from '../lib/db.js';
import { StatService } from '../services/stat.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new StatService(db);

// GET /api/stats — Public
router.get('/', async (_req, res) => {
  try {
    const stats = await service.list();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// PUT /api/stats/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const stat = await service.update(Number(req.params.id), req.body);
    if (!stat) {
      res.status(404).json({ error: 'Stat not found' });
      return;
    }
    res.json(stat);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update stat' });
  }
});

export default router;
