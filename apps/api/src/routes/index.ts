import { Router } from 'express';
import authRoutes from './auth.routes.js';
import organizationRoutes from './organization.routes.js';
import memberRoutes from './member.routes.js';
import timelineRoutes from './timeline.routes.js';
import statRoutes from './stat.routes.js';
import resourceRoutes from './resource.routes.js';
import galleryRoutes from './gallery.routes.js';
import highlightRoutes from './highlight.routes.js';
import testimonialRoutes from './testimonial.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/organization', organizationRoutes);
router.use('/members', memberRoutes);
router.use('/timeline', timelineRoutes);
router.use('/stats', statRoutes);
router.use('/resources', resourceRoutes);
router.use('/gallery', galleryRoutes);
router.use('/highlights', highlightRoutes);
router.use('/testimonials', testimonialRoutes);

export default router;
