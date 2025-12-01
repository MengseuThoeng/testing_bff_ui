// utils/fetchUser.ts
export async function fetchUser() {
  const baseUrl = 'http://localhost:9999'; 
  const res = await fetch(`/api/v1/auth/me`);
    console.log(res)
  if (!res.ok) {
    throw new Error('Failed to fetch user');
  }

  return res.json();
}
