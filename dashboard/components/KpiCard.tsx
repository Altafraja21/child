export default function KpiCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded p-4 shadow">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
