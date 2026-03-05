const db = require('../db/postgres');
const { v4: uuid } = require('uuid');

exports.calculateRisk = async (childId) => {
  const usageResult = await db.query(
    `SELECT COALESCE(SUM(duration_seconds), 0) AS total, 
            COALESCE(SUM(CASE WHEN EXTRACT(HOUR FROM captured_at) BETWEEN 0 AND 5 THEN duration_seconds ELSE 0 END),0) AS late_night
     FROM app_usage WHERE child_id = $1 AND captured_at > NOW() - INTERVAL '24 hours'`,
    [childId]
  );

  const total = Number(usageResult.rows[0].total);
  const lateNight = Number(usageResult.rows[0].late_night);
  const score = Math.min(100, Math.round(total / 120 + lateNight / 60));
  const reason = score > 60 ? 'High late-night or prolonged device usage' : 'Normal usage pattern';

  await db.query('INSERT INTO risk_scores (id, child_id, score, reason) VALUES ($1,$2,$3,$4)', [uuid(), childId, score, reason]);

  return { score, reason };
};
