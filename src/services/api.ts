export const API_URL = "http://localhost:3000";

export async function fetchData(endpoint: string) {
  const res = await fetch(`${API_URL}/${endpoint}`);
  return res.json();
}
