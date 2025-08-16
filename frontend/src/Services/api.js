const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'

export async function search(params) {
  const usp = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => usp.append(k, String(v)))
  const res = await fetch(`${API_BASE}/search?${usp.toString()}`)
  if (!res.ok) throw new Error('Error en búsqueda')
  return res.json()
}

export async function currencies() {
  const res = await fetch(`${API_BASE}/currencies`)
  if (!res.ok) throw new Error('Error al cargar monedas')
  return res.json()
}
