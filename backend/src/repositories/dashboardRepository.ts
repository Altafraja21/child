import { prisma } from '../config/prisma';

export const dashboardRepository = {
  parentDashboard: async (parentId: string) => {
    const children = await prisma.child.findMany({ where: { parentId }, include: { devices: true } });
    const childIds = children.map((c) => c.id);
    const [alerts, reports] = await Promise.all([
      prisma.alert.findMany({ where: { childId: { in: childIds } }, orderBy: { createdAt: 'desc' }, take: 30 }),
      prisma.screenTimeReport.findMany({ where: { childId: { in: childIds } }, orderBy: { weekStart: 'desc' }, take: 20 })
    ]);
    return { children, alerts, reports };
  }
};
