import { Role } from '@prisma/client';
import { Router } from 'express';
import { z } from 'zod';
import { deviceController } from '../controllers/deviceController';
import { authMiddleware } from '../middlewares/auth';
import { authorize } from '../middlewares/rbac';
import { validate } from '../middlewares/validate';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

const registerSchema = z.object({ childId: z.string().uuid(), deviceName: z.string().min(2), platform: z.string().min(2) });
const locationSchema = z.object({
  childId: z.string().uuid(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  recordedAt: z.string().datetime()
});
const usageSchema = z.object({
  childId: z.string().uuid(),
  appPackage: z.string().min(2),
  durationSeconds: z.number().int().min(0),
  capturedAt: z.string().datetime()
});

router.post('/register', authMiddleware, authorize(Role.PARENT, Role.ADMIN), validate(registerSchema), asyncHandler(deviceController.register));
router.post('/location', authMiddleware, authorize(Role.PARENT, Role.CHILD_DEVICE, Role.ADMIN), validate(locationSchema), asyncHandler(deviceController.postLocation));
router.post('/app-usage', authMiddleware, authorize(Role.PARENT, Role.CHILD_DEVICE, Role.ADMIN), validate(usageSchema), asyncHandler(deviceController.postAppUsage));

export default router;
