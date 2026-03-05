let ioInstance;

exports.initializeSocket = (server) => {
  const { Server } = require('socket.io');
  ioInstance = new Server(server, { cors: { origin: '*' } });
  return ioInstance;
};

exports.emitEvent = (event, payload) => {
  if (ioInstance) ioInstance.emit(event, payload);
};
