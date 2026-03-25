import { Router } from 'express';
import { db } from '../lib/db.js';
import { TimelineService } from '../services/timeline.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new TimelineService(db);

// GET /api/timeline — Public
router.get('/', async (_req, res) => {
  try {
    const events = await service.list();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch timeline' });
  }
});

// POST /api/timeline — Admin
router.post('/', authMiddleware, async (req, res) => {
  try {
    const event = await service.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// PUT /api/timeline/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await service.update(Number(req.params.id), req.body);
    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// DELETE /api/timeline/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const event = await service.delete(Number(req.params.id));
    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

export default router;
