import { Router } from 'express';
import { db } from '../lib/db.js';
import { HighlightService } from '../services/highlight.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new HighlightService(db);

// GET /api/highlights — Public
router.get('/', async (_req, res) => {
  try {
    const highlights = await service.list();
    res.json(highlights);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch highlights' });
  }
});

// POST /api/highlights — Admin
router.post('/', authMiddleware, async (req, res) => {
  try {
    const highlight = await service.create(req.body);
    res.status(201).json(highlight);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create highlight' });
  }
});

// PUT /api/highlights/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const highlight = await service.update(Number(req.params.id), req.body);
    if (!highlight) {
      res.status(404).json({ error: 'Highlight not found' });
      return;
    }
    res.json(highlight);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update highlight' });
  }
});

// DELETE /api/highlights/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const highlight = await service.delete(Number(req.params.id));
    if (!highlight) {
      res.status(404).json({ error: 'Highlight not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete highlight' });
  }
});

export default router;
