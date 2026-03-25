import { Router } from 'express';
import { db } from '../lib/db.js';
import { GalleryService } from '../services/gallery.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new GalleryService(db);

// GET /api/gallery — Public (filterable by type)
router.get('/', async (req, res) => {
  try {
    const items = await service.list(req.query.type as string | undefined);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

// GET /api/gallery/:id — Public
router.get('/:id', async (req, res) => {
  try {
    const item = await service.getById(Number(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'Gallery item not found' });
      return;
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch gallery item' });
  }
});

// POST /api/gallery — Auth
router.post('/', authMiddleware, async (req, res) => {
  try {
    const item = await service.create({
      ...req.body,
      uploadedById: (req as any).user.id,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create gallery item' });
  }
});

// PUT /api/gallery/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await service.update(Number(req.params.id), req.body);
    if (!item) {
      res.status(404).json({ error: 'Gallery item not found' });
      return;
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update gallery item' });
  }
});

// DELETE /api/gallery/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const item = await service.delete(Number(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'Gallery item not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete gallery item' });
  }
});

export default router;
