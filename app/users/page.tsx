"use client";
import { apiFetch } from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";

export default function UsersPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: () => apiFetch("users", "/list"),
  });

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p>Error fetching users</p>;
type data ={
    id: number;
    name: string;
    email: string;
    role: string;
}
    if (!data || !Array.isArray(data)) return <p>No users found</p>;
    if (data.length === 0) return <p>No users available</p>;
    
  return (
    <ul>
      {data.map((u: any) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
