import { Router } from 'express';
import { db } from '../lib/db.js';
import { TestimonialService } from '../services/testimonial.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new TestimonialService(db);

// GET /api/testimonials — Public
router.get('/', async (_req, res) => {
  try {
    const testimonials = await service.list();
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// POST /api/testimonials — Admin
router.post('/', authMiddleware, async (req, res) => {
  try {
    const testimonial = await service.create(req.body);
    res.status(201).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
});

// PUT /api/testimonials/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const testimonial = await service.update(Number(req.params.id), req.body);
    if (!testimonial) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    res.json(testimonial);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
});

// DELETE /api/testimonials/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const testimonial = await service.delete(Number(req.params.id));
    if (!testimonial) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
});

export default router;
