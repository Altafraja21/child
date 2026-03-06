export type AlertItem = { id: string; message: string; severity: string; createdAt: string };

export default function AlertsFeed({ alerts }: { alerts: AlertItem[] }) {
  return (
    <ul className="space-y-2">
      {alerts.map((alert) => (
        <li key={alert.id} className="bg-white shadow rounded p-3 border-l-4 border-red-500">
          <div className="font-medium">{alert.message}</div>
          <div className="text-xs text-slate-500">{alert.severity} • {new Date(alert.createdAt).toLocaleString()}</div>
        </li>
      ))}
    </ul>
  );
}
