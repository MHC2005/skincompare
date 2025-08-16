import { useState } from 'react'
import SearchBar from '../Components/SearchBar.jsx'
import ResultsTable from '../Components/ResultsTable.jsx'
import { useQuery } from '@tanstack/react-query'
import { search, currencies } from '../Services/api.js'

export default function Home() {
  const [q, setQ] = useState('')
  const [currency, setCurrency] = useState('USD')

  const { data: fx } = useQuery({ queryKey: ['currencies'], queryFn: currencies })
  const { data } = useQuery({ queryKey: ['search', q, currency], queryFn: () => search({ q, currency, per_page: 25 }) })

  return (
    <>
      <div className="flex items-center gap-4 mt-4">
        <SearchBar onSearch={setQ} />
        <select className="border rounded px-3 py-2" value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {(fx?.currencies || ['USD','EUR','UYU']).map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <ResultsTable items={data?.results || []} currency={currency} />
    </>
  )
}
