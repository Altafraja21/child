import Nav from '../../../components/Nav';

export default function ChildDetailPage({ params }: { params: { id: string } }) {
  return (
    <main>
      <Nav />
      <section className="p-6 space-y-4">
        <h1 className="text-xl font-semibold">Child Activity: {params.id}</h1>
        <div className="bg-white rounded shadow p-4">Activity timeline placeholder</div>
        <div className="bg-white rounded shadow p-4">Per-app usage statistics placeholder</div>
      </section>
    </main>
  );
}
