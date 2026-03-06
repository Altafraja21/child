import { prisma } from '../config/prisma';

export const deviceRepository = {
  register: (childId: string, deviceName: string, platform: string) =>
    prisma.device.create({ data: { childId, deviceName, platform } }),
  saveLocation: (childId: string, latitude: number, longitude: number, recordedAt: Date) =>
    prisma.location.create({ data: { childId, latitude, longitude, recordedAt } }),
  saveUsage: (childId: string, appPackage: string, durationSeconds: number, capturedAt: Date) =>
    prisma.appUsage.create({ data: { childId, appPackage, durationSeconds, capturedAt } }),
  childActivity: (childId: string) =>
    prisma.appUsage.findMany({ where: { childId }, orderBy: { capturedAt: 'desc' }, take: 200 }),
  childLocations: (childId: string) =>
    prisma.location.findMany({ where: { childId }, orderBy: { recordedAt: 'desc' }, take: 100 }),
  childAnalytics: async (childId: string) => {
    const [usage, risks] = await Promise.all([
      prisma.appUsage.findMany({ where: { childId, capturedAt: { gte: new Date(Date.now() - 7 * 24 * 3600 * 1000) } } }),
      prisma.riskScore.findMany({ where: { childId }, orderBy: { createdAt: 'desc' }, take: 10 })
    ]);
    return { usage, risks };
  }
};
