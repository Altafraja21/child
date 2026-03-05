import Link from 'next/link';

const links = ['/dashboard', '/children', '/alerts', '/settings'];

export default function Nav() {
  return (
    <nav className="bg-white shadow px-4 py-3 flex gap-4">
      {links.map((l) => (
        <Link key={l} href={l} className="text-blue-700 hover:underline">
          {l.replace('/', '')}
        </Link>
      ))}
    </nav>
  );
}
