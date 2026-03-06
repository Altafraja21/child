import { Server as HttpServer } from 'http';
import { Server } from 'socket.io';

let io: Server;

export const initSocket = (server: HttpServer) => {
  io = new Server(server, { cors: { origin: '*' } });
  return io;
};

export const emitRealtime = (event: 'location_update' | 'app_usage_update' | 'alert_triggered', payload: unknown) => {
  if (io) io.emit(event, payload);
};
