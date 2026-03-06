import { Role } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export const authorize = (...roles: Role[]) => (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Unauthorized' });
  if (!roles.includes(req.user.role)) return res.status(StatusCodes.FORBIDDEN).json({ message: 'Forbidden' });
  return next();
};
