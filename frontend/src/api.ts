const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

export type Offer = {
  market: string;
  price: number;
  currency: string;
  price_converted: number;
  fees_included: boolean;
  in_stock: boolean;
  url: string;
  updated_at: string;
}

export type Skin = {
  id: string;
  name: string;
  exterior?: string;
  stattrak?: boolean;
  souvenir?: boolean;
  image?: string;
  offers: Offer[];
}

export async function search(params: Record<string, string | number | boolean>) {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => usp.append(k, String(v)));
  const res = await fetch(`${API_BASE}/search?${usp.toString()}`);
  if (!res.ok) throw new Error('Error en búsqueda');
  return res.json() as Promise<{ results: Skin[]; paging: { page: number; per_page: number; total: number } }>;
}

export async function currencies() {
  const res = await fetch(`${API_BASE}/currencies`);
  if (!res.ok) throw new Error('Error al cargar monedas');
  return res.json() as Promise<{ currencies: string[]; rates: Record<string, number> }>;
}

export async function markets() {
  const res = await fetch(`${API_BASE}/markets`);
  if (!res.ok) throw new Error('Error al cargar marketplaces');
  return res.json() as Promise<{ markets: string[] }>;
}
