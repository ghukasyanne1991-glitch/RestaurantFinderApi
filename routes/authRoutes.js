import express from 'express';
import { register, login, uploadProfilePicture } from '../controllers/authController.js';
import validate from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../validators/authValidator.js';
import { uploadUserPicture } from '../middlewares/upload.js';
import auth from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', uploadUserPicture, validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.patch('/me/picture', auth, uploadUserPicture, uploadProfilePicture);

export default router;
