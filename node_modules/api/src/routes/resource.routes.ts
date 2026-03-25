import { Router } from 'express';
import { db } from '../lib/db.js';
import { ResourceService } from '../services/resource.service.js';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new ResourceService(db);

// GET /api/resources — Public (paginated, searchable, filterable)
router.get('/', async (req, res) => {
  try {
    const result = await service.list({
      categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined,
      search: req.query.search as string | undefined,
      page: req.query.page ? Number(req.query.page) : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resources' });
  }
});

// GET /api/resources/featured — Public
router.get('/featured', async (_req, res) => {
  try {
    const resource = await service.getFeatured();
    res.json(resource);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch featured resource' });
  }
});

// GET /api/resources/categories — Public
router.get('/categories', async (_req, res) => {
  try {
    const categories = await service.listCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// POST /api/resources/categories — Admin
router.post('/categories', authMiddleware, async (req, res) => {
  try {
    const category = await service.createCategory(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// GET /api/resources/:id — Public
router.get('/:id', async (req, res) => {
  try {
    const resource = await service.getById(Number(req.params.id));
    if (!resource) {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }
    res.json(resource);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch resource' });
  }
});

// POST /api/resources — Auth
router.post('/', authMiddleware, async (req, res) => {
  try {
    const resource = await service.create({
      ...req.body,
      uploadedById: (req as any).user.id,
    });
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create resource' });
  }
});

// PUT /api/resources/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const resource = await service.update(Number(req.params.id), req.body);
    if (!resource) {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }
    res.json(resource);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update resource' });
  }
});

// DELETE /api/resources/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const resource = await service.delete(Number(req.params.id));
    if (!resource) {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete resource' });
  }
});

// POST /api/resources/:id/download — Public (tracks download)
router.post('/:id/download', optionalAuthMiddleware, async (req, res) => {
  try {
    const userId = (req as any).user?.id;
    const resource = await service.trackDownload(Number(req.params.id), userId);
    if (!resource) {
      res.status(404).json({ error: 'Resource not found' });
      return;
    }
    res.json({ fileUrl: resource.fileUrl, downloadCount: resource.downloadCount });
  } catch (err) {
    res.status(500).json({ error: 'Failed to track download' });
  }
});

export default router;
