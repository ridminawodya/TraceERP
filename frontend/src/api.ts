import './polish.css';

const cache = new Map<string, { at: number; data: Promise<unknown> }>();
const FRESH_MS = 30_000;
let loading = 0;

const track = (change: number) => {
  loading += change;
  document.body.classList.toggle('busy', loading > 0);
};

async function request(path: string, token?: string, body?: unknown) {
  track(1);
  try {
    const response = await fetch(`/api${path}`, {
      method: body ? 'POST' : 'GET',
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      const message = error?.message ?? `Request failed (${response.status})`;
      throw new Error(Array.isArray(message) ? message.join(', ') : message);
    }
    return response.status === 204 ? undefined : await response.json();
  } finally {
    track(-1);
  }
}

// Reads are reused for 30 seconds. Any change clears them.
export function api<T>(path: string, token?: string, body?: unknown): Promise<T> {
  if (body) {
    cache.clear();
    return request(path, token, body).finally(() => cache.clear()) as Promise<T>;
  }
  const key = `${token} ${path}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < FRESH_MS) return hit.data as Promise<T>;

  const data = request(path, token);
  cache.set(key, { at: Date.now(), data });
  data.catch(() => cache.delete(key));
  return data as Promise<T>;
}
