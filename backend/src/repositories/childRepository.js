const db = require('../db/postgres');

exports.registerDevice = ({ deviceId, childId, deviceName, platform }) =>
  db.query('INSERT INTO devices (id, child_id, device_name, platform) VALUES ($1,$2,$3,$4) RETURNING *', [deviceId, childId, deviceName, platform]);

exports.saveLocation = ({ id, childId, latitude, longitude, recordedAt }) =>
  db.query('INSERT INTO locations (id, child_id, latitude, longitude, recorded_at) VALUES ($1,$2,$3,$4,$5) RETURNING *', [id, childId, latitude, longitude, recordedAt]);

exports.saveAppUsage = ({ id, childId, appPackage, durationSeconds, capturedAt }) =>
  db.query('INSERT INTO app_usage (id, child_id, app_package, duration_seconds, captured_at) VALUES ($1,$2,$3,$4,$5) RETURNING *', [id, childId, appPackage, durationSeconds, capturedAt]);

exports.getActivityByChildId = (childId) =>
  db.query(
    `SELECT l.latitude, l.longitude, l.recorded_at, a.app_package, a.duration_seconds, a.captured_at
     FROM locations l
     FULL OUTER JOIN app_usage a ON l.child_id = a.child_id
     WHERE COALESCE(l.child_id, a.child_id) = $1
     ORDER BY COALESCE(l.recorded_at, a.captured_at) DESC
     LIMIT 200`,
    [childId]
  );
