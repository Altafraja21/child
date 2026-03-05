export const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function fetchJson(path: string, token?: string) {
  const response = await fetch(`${apiBase}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    cache: 'no-store'
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
