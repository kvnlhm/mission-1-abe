import express from 'express';
import { getCoursesWithFilters } from '../controllers/KelasController.js';
import authenticateToken from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, getCoursesWithFilters);

export default router;
