import multer from 'multer';
import fs from 'fs/promises';
import path from 'path';

const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
];

const fileFilter = (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new Error(
                'Only image files are allowed (jpeg, jpg, png, gif, webp)'
            ),
            false
        );
    }
};

const createStorage = (folder) =>
    multer.diskStorage({
        destination: (req, file, cb) => {
            const dest = path.join('uploads', folder);
            fs.mkdirSync(dest, { recursive: true });
            cb(null, dest);
        },
        filename: (req, file, cb) => {
            const uniqueSuffix =
                Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = path.extname(file.originalname).toLowerCase();
            cb(null, file.fieldname + '-' + uniqueSuffix + ext);
        },
    });

const uploadUserPicture = multer({
    storage: createStorage('users'),
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 },
}).single('profilePicture');

const uploadRestaurantImage = multer({
    storage: createStorage('restaurants'),
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
}).single('coverImage');

const uploadProductImages = multer({
    storage: createStorage('products'),
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
}).array('images', 5);

export {
    uploadUserPicture,
    uploadRestaurantImage,
    uploadProductImages,
};
