export const MATRIMONY_API_BASE =
  process.env.NEXT_PUBLIC_MATRIMONY_API_URL ||
  "https://api.ybproductions.co.in/api/v1/matrimony";

export async function postMatrimonyApi<T = unknown>(
  endpoint: string,
  payload: Record<string, unknown>,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(headers || {}) },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getMatrimonyApi<T = unknown>(
  endpoint: string,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "GET",
      headers: { "Content-Type": "application/json", ...(headers || {}) },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function patchMatrimonyApi<T = unknown>(
  endpoint: string,
  payload: Record<string, unknown>,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...(headers || {}) },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function deleteMatrimonyApi<T = unknown>(
  endpoint: string,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    const res = await fetch(`${MATRIMONY_API_BASE}${endpoint}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...(headers || {}) },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
