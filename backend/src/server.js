const http = require('http');
const fs = require('fs');
const path = require('path');
const app = require('./app');
const env = require('./config/env');
const db = require('./db/postgres');
const { initializeSocket } = require('./events/socket');

const server = http.createServer(app);
initializeSocket(server);

async function bootstrap() {
  const schema = fs.readFileSync(path.join(__dirname, 'db/schema.sql')).toString();
  await db.pool.query(schema);

  server.listen(env.port, () => {
    console.log(`Backend listening on ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start backend', error);
  process.exit(1);
});
