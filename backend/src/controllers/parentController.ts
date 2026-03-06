import { Request, Response } from 'express';
import { dashboardRepository } from '../repositories/dashboardRepository';
import { deviceRepository } from '../repositories/deviceRepository';

export const parentController = {
  dashboard: async (req: Request, res: Response) => {
    const data = await dashboardRepository.parentDashboard(req.user!.sub);
    return res.json(data);
  },
  childLocation: async (req: Request, res: Response) => {
    const data = await deviceRepository.childLocations(req.params.id);
    return res.json({ locations: data });
  },
  childActivity: async (req: Request, res: Response) => {
    const data = await deviceRepository.childActivity(req.params.id);
    return res.json({ activity: data });
  },
  childAnalytics: async (req: Request, res: Response) => {
    const data = await deviceRepository.childAnalytics(req.params.id);
    return res.json(data);
  }
};
