import { Router } from 'express';
import { z } from 'zod';
import { authController } from '../controllers/authController';
import { asyncHandler } from '../utils/asyncHandler';
import { validate } from '../middlewares/validate';

const router = Router();

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

router.post('/register', validate(authSchema), asyncHandler(authController.register));
router.post('/login', validate(authSchema), asyncHandler(authController.login));

export default router;
