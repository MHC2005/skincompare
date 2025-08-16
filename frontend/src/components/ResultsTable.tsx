import type { Skin } from '../api'

type Props = {
  items: Skin[]
  currency: string
}

export default function ResultsTable({ items, currency }: Props) {
  if (!items.length) {
    return <p className="text-center text-gray-500 mt-8">Sin resultados</p>
  }
  return (
    <div className="mt-6 px-4">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow">
          <thead>
            <tr className="text-left border-b">
              <th className="p-3">Skin</th>
              <th className="p-3">Exterior</th>
              <th className="p-3">StatTrak</th>
              <th className="p-3">Mejor precio ({currency})</th>
              <th className="p-3">Marketplace</th>
              <th className="p-3">Link</th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => {
              const best = s.offers[0]
              return (
                <tr key={s.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 flex items-center gap-3">
                    {s.image && <img src={s.image} className="w-16 h-10 object-cover rounded" />}
                    <span className="font-medium">{s.name}</span>
                  </td>
                  <td className="p-3">{s.exterior || '-'}</td>
                  <td className="p-3">{s.stattrak ? 'Sí' : 'No'}</td>
                  <td className="p-3 font-semibold">{best?.price_converted?.toFixed(2)}</td>
                  <td className="p-3">{best?.market}</td>
                  <td className="p-3">
                    <a className="text-blue-600 underline" href={best?.url} target="_blank">Ver</a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
