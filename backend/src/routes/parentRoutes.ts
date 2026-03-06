import { Role } from '@prisma/client';
import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth';
import { authorize } from '../middlewares/rbac';
import { parentController } from '../controllers/parentController';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.get('/dashboard', authMiddleware, authorize(Role.PARENT, Role.ADMIN), asyncHandler(parentController.dashboard));
router.get('/child/:id/location', authMiddleware, authorize(Role.PARENT, Role.ADMIN), asyncHandler(parentController.childLocation));
router.get('/child/:id/activity', authMiddleware, authorize(Role.PARENT, Role.ADMIN), asyncHandler(parentController.childActivity));
router.get('/child/:id/analytics', authMiddleware, authorize(Role.PARENT, Role.ADMIN), asyncHandler(parentController.childAnalytics));

export default router;
