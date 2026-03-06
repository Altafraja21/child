import http from 'http';
import { app } from './app';
import { env } from './config/env';
import { prisma } from './config/prisma';
import { redis } from './config/redis';
import { initSocket } from './services/socketService';

const server = http.createServer(app);
initSocket(server);

async function start() {
  await prisma.$connect();
  await redis.connect();

  server.listen(env.PORT, () => {
    console.log(`Backend API listening on ${env.PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start backend', error);
  process.exit(1);
});
