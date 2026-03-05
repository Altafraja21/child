const db = require('../db/postgres');

exports.getParentDashboard = async (parentId) => {
  const children = await db.query('SELECT id, name FROM children WHERE parent_id = $1', [parentId]);
  const alerts = await db.query(
    `SELECT al.* FROM alerts al
     JOIN children c ON c.id = al.child_id
     WHERE c.parent_id = $1
     ORDER BY al.created_at DESC LIMIT 20`,
    [parentId]
  );
  return { children: children.rows, alerts: alerts.rows };
};
