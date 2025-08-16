import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import NotFound from './Pages/NotFound.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow">
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-bold">SkinCompare</h1>
          <nav className="text-sm">
            <Link className="underline" to="/">Inicio</Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
