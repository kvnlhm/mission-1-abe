import express from 'express';
import kelasRoutes from './kelasRoutes.js';
import courseRoutes from './courseRoutes.js';
import authRoutes from './authRoutes.js';
import uploadRoutes from './uploadRoutes.js';

const router = express.Router();

router.use('/kelas', kelasRoutes);
router.use('/course', courseRoutes);
router.use('/auth', authRoutes);
router.use('/upload', uploadRoutes);

export default router;
