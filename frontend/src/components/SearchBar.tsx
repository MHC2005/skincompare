import { useState, useEffect } from 'react'

type Props = {
  onSearch: (q: string) => void
}

export default function SearchBar({ onSearch }: Props) {
  const [q, setQ] = useState('')

  useEffect(() => {
    const h = setTimeout(() => onSearch(q), 300)
    return () => clearTimeout(h)
  }, [q])

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      <input
        className="w-full border rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring"
        placeholder="Buscar skins (ej. 'AK-47 Redline')"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
    </div>
  )
}
