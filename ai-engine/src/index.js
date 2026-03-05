require('dotenv').config();
const { Pool } = require('pg');
const Redis = require('ioredis');
const { v4: uuid } = require('uuid');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const redis = new Redis(process.env.REDIS_URL);
const pollMs = Number(process.env.POLL_INTERVAL_MS || 120000);

async function detectUnusualUsage() {
  const query = `
    SELECT child_id, COALESCE(SUM(duration_seconds),0) AS total_usage,
           COALESCE(SUM(CASE WHEN EXTRACT(HOUR FROM captured_at) BETWEEN 0 AND 5 THEN duration_seconds ELSE 0 END),0) AS late_night
    FROM app_usage
    WHERE captured_at > NOW() - INTERVAL '24 HOURS'
    GROUP BY child_id
  `;

  const { rows } = await pool.query(query);

  for (const row of rows) {
    const score = Math.min(100, Math.round(Number(row.total_usage) / 100 + Number(row.late_night) / 45));
    const reason = score > 70 ? 'Unusual or late-night usage pattern detected' : 'No anomaly';

    await pool.query('INSERT INTO risk_scores (id, child_id, score, reason) VALUES ($1,$2,$3,$4)', [uuid(), row.child_id, score, reason]);

    if (score > 70) {
      await pool.query('INSERT INTO alerts (id, child_id, type, message, severity) VALUES ($1,$2,$3,$4,$5)', [
        uuid(),
        row.child_id,
        'ai_risk',
        reason,
        'high'
      ]);
      await redis.publish('alerts', JSON.stringify({ childId: row.child_id, score, reason }));
    }
  }
}

setInterval(() => {
  detectUnusualUsage().catch((error) => console.error('AI engine failed:', error.message));
}, pollMs);

console.log(`AI engine polling every ${pollMs}ms`);
