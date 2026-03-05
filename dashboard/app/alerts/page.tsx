import Nav from '../../components/Nav';

export default function AlertsPage() {
  return (
    <main>
      <Nav />
      <section className="p-6">
        <h1 className="text-xl font-semibold mb-4">Alerts</h1>
        <ul className="space-y-2">
          <li className="bg-white shadow rounded p-3">Late-night usage detected</li>
          <li className="bg-white shadow rounded p-3">Unusual app session duration</li>
        </ul>
      </section>
    </main>
  );
}
