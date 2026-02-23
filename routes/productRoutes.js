import express from 'express';
import { createProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { uploadProductImages } from '../middlewares/upload.js';
import validate from '../middlewares/validate.js';
import { createProductSchema, updateProductSchema } from '../validators/productValidator.js';
import auth from '../middlewares/authMiddleware.js';

const router = express.Router({mergeParams:true});
router.use(auth);

router.post('/', uploadProductImages, validate(createProductSchema), createProduct);
router.put('/:productId', uploadProductImages, validate(updateProductSchema), updateProduct);
router.delete('/:productId', deleteProduct);

export default router;
