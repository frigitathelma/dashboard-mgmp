import { Router } from 'express';
import { db } from '../lib/db.js';
import { MemberService } from '../services/member.service.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();
const service = new MemberService(db);

// GET /api/members — Public
router.get('/', async (_req, res) => {
  try {
    const members = await service.list();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch members' });
  }
});

// POST /api/members — Admin
router.post('/', authMiddleware, async (req, res) => {
  try {
    const member = await service.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create member' });
  }
});

// PUT /api/members/:id — Admin
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const member = await service.update(Number(req.params.id), req.body);
    if (!member) {
      res.status(404).json({ error: 'Member not found' });
      return;
    }
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update member' });
  }
});

// DELETE /api/members/:id — Admin
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const member = await service.delete(Number(req.params.id));
    if (!member) {
      res.status(404).json({ error: 'Member not found' });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete member' });
  }
});

export default router;
