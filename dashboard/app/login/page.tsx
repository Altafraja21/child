export default function LoginPage() {
  return (
    <main className="min-h-screen grid place-items-center">
      <form className="bg-white p-8 rounded shadow w-full max-w-sm space-y-3">
        <h1 className="text-xl font-semibold">Parent Login</h1>
        <input className="w-full border p-2 rounded" placeholder="Email" type="email" />
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Sign in</button>
      </form>
    </main>
  );
}
