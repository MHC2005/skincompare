import { useEffect, useState } from 'react'
export default function useDebounce(value, delay=300) {
  const [v, setV] = useState(value)
  useEffect(() => { const h=setTimeout(()=>setV(value), delay); return ()=>clearTimeout(h) }, [value, delay])
  return v
}
