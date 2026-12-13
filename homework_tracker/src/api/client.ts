export const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  if (!res.ok) {
    throw new HttpError(
      res.status,
      `${options.method ?? "GET"} ${path} failed: ${res.status} ${res.statusText}`,
    );
  }
  
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
