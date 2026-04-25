import multer from 'multer';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

try {
    mkdirSync('uploads');
} catch (err) {
    if (err.code !== 'EEXIST') throw err;
}

export default upload;
