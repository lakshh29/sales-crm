type Service = "auth" | "users" | "sales" | "reports";

const serviceBaseUrls: Record<Service, string> = {
  auth: process.env.NEXT_PUBLIC_AUTH_API!,
  users: process.env.NEXT_PUBLIC_USERS_API!,
  sales: process.env.NEXT_PUBLIC_SALES_API!,
  reports: process.env.NEXT_PUBLIC_REPORTS_API!,
};

export async function apiFetch<T>(
  service: Service,
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const baseUrl = serviceBaseUrls[service];
  const res = await fetch(`${baseUrl}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
  return res.json();
}
