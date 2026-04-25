import { getKelas, getKelasById, createKelas, updateKelas, deleteKelas } from '../models/KelasModel.js';

export const getAllKelas = async (req, res) => {
    try {
        const kelas = await getKelas();
        if (kelas) {
            res.send(kelas);
        } else {
            res.status(404).send({ message: 'No kelas found' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Server error', error: error.message });
    }
};

export const getKelasByIdController = async (req, res) => {
    try {
        const kelas = await getKelasById(req.params.id);
        if (kelas && kelas.length > 0) {
            res.send(kelas);
        } else {
            res.status(404).send({ message: 'Kelas not found' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Server error', error: error.message });
    }
};

export const createKelasController = async (req, res) => {
    try {
        const kelas = await createKelas(req.body);
        if (kelas) {
            res.status(201).send(kelas);
        } else {
            res.status(400).send({ message: 'Failed to create kelas' });
        }
    } catch (error) {
        res.status(400).send({ message: 'Failed to create kelas', error: error.message });
    }
};

export const updateKelasController = async (req, res) => {
    try {
        const kelas = await updateKelas(req.params.id, req.body);
        if (kelas && kelas.length > 0) {
            res.send(kelas);
        } else {
            res.status(404).send({ message: 'Kelas not found' });
        }
    } catch (error) {
        res.status(400).send({ message: 'Failed to update kelas', error: error.message });
    }
};

export const deleteKelasController = async (req, res) => {
    try {
        const success = await deleteKelas(req.params.id);
        if (success) {
            res.status(200).send({ message: 'Kelas deleted successfully' });
        } else {
            res.status(404).send({ message: 'Kelas not found' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Server error', error: error.message });
    }
};

export const getCoursesWithFilters = async (req, res) => {
    try {
        let courses = await getKelas();
        
        if (req.query.level) {
            courses = courses.filter(course => 
                course.difficulty_level && course.difficulty_level.toLowerCase() === req.query.level.toLowerCase()
            );
        }
        
        if (req.query.category) {
            courses = courses.filter(course => 
                course.category_id == req.query.category
            );
        }
        
        if (req.query.active !== undefined) {
            const isActive = req.query.active === 'true' || req.query.active === '1';
            courses = courses.filter(course => course.is_active == isActive);
        }
        
        if (req.query.search) {
            const searchTerm = req.query.search.toLowerCase();
            courses = courses.filter(course => 
                (course.class_name?.toLowerCase().includes(searchTerm)) ||
                (course.description?.toLowerCase().includes(searchTerm))
            );
        }
        
        if (req.query.sortBy) {
            switch(req.query.sortBy) {
                case 'name':
                    courses.sort((a, b) => a.class_name.localeCompare(b.class_name));
                    break;
                case 'price':
                    courses.sort((a, b) => a.price - b.price);
                    break;
                case 'level':
                    courses.sort((a, b) => (a.difficulty_level || '').localeCompare(b.difficulty_level || ''));
                    break;
                case 'duration':
                    courses.sort((a, b) => (a.duration_hours || 0) - (b.duration_hours || 0));
                    break;
                case 'created':
                    courses.sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
                    break;
                default:
                    courses.sort((a, b) => a.class_name.localeCompare(b.class_name));
            }
        }
        
        res.status(200).json({
            message: 'Courses retrieved successfully',
            courses: courses,
            total: courses.length
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve courses', error: error.message });
    }
};
