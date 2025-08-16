import { useEffect, useState } from 'react'
export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('')
  useEffect(() => { const h = setTimeout(() => onSearch(q), 300); return () => clearTimeout(h) }, [q])
  return (
    <input
      className="border rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring w-full"
      placeholder="Buscar skins (ej. 'AK-47 Redline')"
      value={q}
      onChange={(e) => setQ(e.target.value)}
    />
  )
}
