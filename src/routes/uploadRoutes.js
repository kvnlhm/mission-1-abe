import express from 'express';
import { uploadFile } from '../controllers/UploadController.js';
import authenticateToken from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/', authenticateToken, upload.single('file'), uploadFile);

export default router;
