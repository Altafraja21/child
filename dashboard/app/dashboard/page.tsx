import Nav from '../../components/Nav';
import KpiCard from '../../components/KpiCard';

export default function DashboardPage() {
  return (
    <main>
      <Nav />
      <section className="p-6 grid gap-4 md:grid-cols-4">
        <KpiCard label="Screen Time Today" value="3h 21m" />
        <KpiCard label="Active Alerts" value={2} />
        <KpiCard label="Children" value={1} />
        <KpiCard label="Risk Score" value={74} />
      </section>
      <section className="p-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded shadow p-4">Screen Time Chart Placeholder</div>
        <div className="bg-white rounded shadow p-4">Live Location Map Placeholder</div>
      </section>
    </main>
  );
}
