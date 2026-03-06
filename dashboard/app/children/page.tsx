import Nav from '../../components/Nav';
import Link from 'next/link';

export default function ChildrenPage() {
  return (
    <main>
      <Nav />
      <section className="p-6">
        <h1 className="text-xl font-semibold mb-4">Children</h1>
        <Link href="/child/demo-child" className="text-blue-700 underline">View child activity</Link>
      </section>
    </main>
  );
}
