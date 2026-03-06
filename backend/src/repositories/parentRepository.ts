import { Role } from '@prisma/client';
import { prisma } from '../config/prisma';

export const parentRepository = {
  create: (email: string, passwordHash: string) =>
    prisma.parent.create({ data: { email, passwordHash, role: Role.PARENT }, select: { id: true, email: true, role: true } }),
  findByEmail: (email: string) => prisma.parent.findUnique({ where: { email } })
};
