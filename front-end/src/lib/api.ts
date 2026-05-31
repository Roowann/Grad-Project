const BASE_URL = "http://localhost:3000";

function getToken(): string | null {
  try {
    return localStorage.getItem("access_token");
  } catch {
    return null;
  }
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong");
  }
  return data as T;
}

export interface RegisterPayload {
  userName: string;
  email: string;
  password: string;
  DOB: string;
  University?: string;
  location: string;
  gender: "male" | "female";
}

export interface AuthResponse {
  message: string;
  access_token: string;
  refresh_token: string;
  data?: { student: any };
}

export async function apiRegister(payload: RegisterPayload): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/students/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<AuthResponse>(res);
}

export async function apiLogin(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/students/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse<AuthResponse>(res);
}

export async function apiForgetPassword(email: string): Promise<{ message: string }> {
  const res = await fetch(`${BASE_URL}/students/forget-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return handleResponse(res);
}

export async function apiVerifyOTP(email: string, otp: string): Promise<{ message: string }> {
  const res = await fetch(`${BASE_URL}/students/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  return handleResponse(res);
}

export async function apiResetPassword(
  email: string,
  newPassword: string
): Promise<{ message: string }> {
  const res = await fetch(`${BASE_URL}/students/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, newPassword }),
  });
  return handleResponse(res);
}

export async function apiGetProfile(): Promise<any> {
  const res = await fetch(`${BASE_URL}/students/profile`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export async function apiSaveCareer(skills: string[], interests: string[]): Promise<any> {
  const res = await fetch(`${BASE_URL}/career/save-skills`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ skills, interests }),
  });
  return handleResponse(res);
}

export async function apiGetRecommendations(): Promise<any> {
  const res = await fetch(`${BASE_URL}/career/recommend`, {
    headers: authHeaders(),
  });
  return handleResponse(res);
}

export function saveTokens(access: string, refresh: string) {
  localStorage.setItem("access_token", access);
  localStorage.setItem("refresh_token", refresh);
}

export function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

export function isLoggedIn(): boolean {
  return !!getToken();
}