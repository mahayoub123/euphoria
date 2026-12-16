const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

// عدّل هنا فقط إن كان التوكن محفوظاً بطريقة مختلفة
export const getToken = () => localStorage.getItem("token");
export const clearToken = () => localStorage.removeItem("token");

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

interface Options {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
}

export async function api<T>(
  path: string,
  { method = "GET", body }: Options = {},
): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && token) {
      clearToken();
      window.location.href = "/login";
    }
    throw new ApiError(res.status, data?.code ?? "unknown_error");
  }

  return data as T;
}
