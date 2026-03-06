import Nav from '../../components/Nav';
import KpiCard from '../../components/KpiCard';
import ScreenTimeChart from '../../components/ScreenTimeChart';
import LiveLocationMap from '../../components/LiveLocationMap';

export default function DashboardPage() {
  return (
    <main>
      <Nav />
      <section className="p-6 grid gap-4 md:grid-cols-4">
        <KpiCard label="Screen Time Today" value="4h 12m" />
        <KpiCard label="Active Alerts" value={3} />
        <KpiCard label="Monitored Devices" value={2} />
        <KpiCard label="Risk Score" value={81} />
      </section>
      <section className="p-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-3">Weekly Screen Time</h2>
          <ScreenTimeChart values={[110, 135, 98, 142, 160, 175, 155]} />
        </div>
        <div className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-3">Live Location</h2>
          <LiveLocationMap />
        </div>
      </section>
    </main>
  );
}
