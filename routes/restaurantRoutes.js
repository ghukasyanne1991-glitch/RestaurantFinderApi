import express from 'express';
import { createRestaurant, updateRestaurant, deleteRestaurant } from '../controllers/restaurantController.js';
import { uploadRestaurantImage } from '../middlewares/upload.js';
import validate from '../middlewares/validate.js';
import { createRestaurantSchema, updateRestaurantSchema } from '../validators/restaurantValidator.js';

const router = express.Router();

router.post('/', uploadRestaurantImage, validate(createRestaurantSchema), createRestaurant);
router.put('/:id', uploadRestaurantImage, validate(updateRestaurantSchema), updateRestaurant);
router.delete('/:id', deleteRestaurant);

export default router;
