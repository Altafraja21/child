import bcrypt from 'bcryptjs';
import { StatusCodes } from 'http-status-codes';
import { Request, Response } from 'express';
import { parentRepository } from '../repositories/parentRepository';
import { signToken } from '../utils/jwt';

export const authController = {
  register: async (req: Request, res: Response) => {
    const { email, password } = req.body as { email: string; password: string };
    const existing = await parentRepository.findByEmail(email);
    if (existing) return res.status(StatusCodes.CONFLICT).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 12);
    const parent = await parentRepository.create(email, passwordHash);
    return res.status(StatusCodes.CREATED).json({ parent });
  },

  login: async (req: Request, res: Response) => {
    const { email, password } = req.body as { email: string; password: string };
    const parent = await parentRepository.findByEmail(email);
    if (!parent) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, parent.passwordHash);
    if (!ok) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid credentials' });

    const token = signToken({ sub: parent.id, email: parent.email, role: parent.role });
    return res.json({ token });
  }
};
