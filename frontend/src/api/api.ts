const API_URL = "http://localhost:3000"; // cambia si tu backend usa otro puerto

export async function fetchAPI(endpoint: string) {
  const res = await fetch(`${API_URL}${endpoint}`);

  if (!res.ok) {
    throw new Error("Error al conectar con el backend");
  }

  return res.json();
}