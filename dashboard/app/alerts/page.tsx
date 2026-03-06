import Nav from '../../components/Nav';
import AlertsFeed from '../../components/AlertsFeed';

const alerts = [
  { id: '1', message: 'Late-night usage detected past 1:30 AM', severity: 'high', createdAt: new Date().toISOString() },
  { id: '2', message: 'Excessive social app usage', severity: 'medium', createdAt: new Date().toISOString() }
];

export default function AlertsPage() {
  return (
    <main>
      <Nav />
      <section className="p-6">
        <h1 className="text-xl font-semibold mb-4">Alerts</h1>
        <AlertsFeed alerts={alerts} />
      </section>
    </main>
  );
}
