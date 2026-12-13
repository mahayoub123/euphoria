const API = "/api/auth";

export interface User {
  id: string;
  username: string;
  email: string;
}
export interface AuthResponse {
  token: string;
  user: User;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("server_error");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.code ?? "server_error");
  return data as T;
}

export const loginRequest = (b: { identifier: string; password: string }) =>
  post<AuthResponse>("/login", b);
export const registerRequest = (b: {
  username?: string;
  email: string;
  password: string;
  newsletter?: boolean;
}) => post<AuthResponse>("/register", b);
export const resetPasswordRequest = (b: { token: string; password: string }) =>
  post<{ ok: boolean }>("/reset-password", b);
