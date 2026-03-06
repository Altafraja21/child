import { StatusCodes } from 'http-status-codes';
import { Request, Response } from 'express';
import { redis } from '../config/redis';
import { deviceRepository } from '../repositories/deviceRepository';
import { calculateAndPersistRisk } from '../services/riskService';
import { emitRealtime } from '../services/socketService';
import { prisma } from '../config/prisma';

export const deviceController = {
  register: async (req: Request, res: Response) => {
    const { childId, deviceName, platform } = req.body as { childId: string; deviceName: string; platform: string };
    const device = await deviceRepository.register(childId, deviceName, platform);
    return res.status(StatusCodes.CREATED).json(device);
  },

  postLocation: async (req: Request, res: Response) => {
    const { childId, latitude, longitude, recordedAt } = req.body as {
      childId: string;
      latitude: number;
      longitude: number;
      recordedAt: string;
    };

    const location = await deviceRepository.saveLocation(childId, latitude, longitude, new Date(recordedAt));
    await redis.set(`child:${childId}:latest_location`, JSON.stringify(location));
    emitRealtime('location_update', location);
    return res.status(StatusCodes.CREATED).json(location);
  },

  postAppUsage: async (req: Request, res: Response) => {
    const { childId, appPackage, durationSeconds, capturedAt } = req.body as {
      childId: string;
      appPackage: string;
      durationSeconds: number;
      capturedAt: string;
    };

    const usage = await deviceRepository.saveUsage(childId, appPackage, durationSeconds, new Date(capturedAt));
    emitRealtime('app_usage_update', usage);

    const { ai } = await calculateAndPersistRisk(childId);
    if (ai.risk_score >= 70) {
      const alert = await prisma.alert.create({
        data: {
          childId,
          type: 'risk_score',
          message: ai.alerts.join('; ') || 'High risk usage pattern detected',
          severity: 'high'
        }
      });
      emitRealtime('alert_triggered', alert);
    }

    return res.status(StatusCodes.CREATED).json({ usage, risk: ai });
  }
};
