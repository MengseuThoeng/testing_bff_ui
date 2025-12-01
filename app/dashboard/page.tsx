"use client";

import { useEffect, useState } from "react";

interface User {
  userId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/v1/auth/me", {
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch user, status: ${res.status}`);
        }

        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!user) return <p className="text-gray-500">No user data</p>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold mb-4 text-center">User Dashboard</h1>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Username:</span>
          <span className="text-gray-900">{user.username}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Email:</span>
          <span className="text-gray-900">{user.email}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Full Name:</span>
          <span className="text-gray-900">{user.firstName} {user.lastName}</span>
        </div>
      </div>
    </div>
  );
}
