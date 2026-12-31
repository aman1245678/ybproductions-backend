export const MATRIMONY_API_BASE =
  process.env.NEXT_PUBLIC_MATRIMONY_API_URL ||
  "https://api.ybproductions.co.in/api/v1/matrimony";

/**
 * Sends a POST payload to the live Aashirwaad Matrimony PostgreSQL backend.
 * Fails silently to null if network is temporarily unreachable so local fallback stays smooth.
 */
export async function postMatrimonyApi<T = unknown>(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Reads data from the live Aashirwaad Matrimony PostgreSQL backend.
 */
export async function getMatrimonyApi<T = unknown>(
  endpoint: string,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(headers || {}),
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
