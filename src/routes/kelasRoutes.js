import express from 'express';
import { 
    getAllKelas, 
    getKelasByIdController, 
    createKelasController, 
    updateKelasController, 
    deleteKelasController
} from '../controllers/KelasController.js';

const router = express.Router();

router.get('/', getAllKelas);
router.get('/:id', getKelasByIdController);
router.post('/', createKelasController);
router.patch('/:id', updateKelasController);
router.delete('/:id', deleteKelasController);

export default router;
