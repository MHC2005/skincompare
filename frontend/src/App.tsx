import './styles.css'
import './i18n'
import SearchBar from './components/SearchBar'
import ResultsTable from './components/ResultsTable'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { search, currencies } from './api'

export default function App() {
  const [q, setQ] = useState('')
  const [currency, setCurrency] = useState('USD')

  const { data: fx } = useQuery({ queryKey: ['currencies'], queryFn: currencies })
  const { data } = useQuery({
    queryKey: ['search', q, currency],
    queryFn: () => search({ q, currency, per_page: 25 }),
  })

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">CS2 Skins Comparator</h1>
          <div>
            <select
              className="border rounded px-3 py-2"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {fx?.currencies?.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <SearchBar onSearch={setQ} />
        <ResultsTable items={data?.results || []} currency={currency} />
      </main>

      <footer className="text-center text-xs text-gray-500 py-6">
        Zona horaria: America/Montevideo — Build: {String((globalThis as any).__DATE__ || '')}
      </footer>
    </div>
  )
}
