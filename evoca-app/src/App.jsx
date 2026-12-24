import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Cards from './pages/Cards'

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Գլխավոր</Link> <Link to="/cards">Քարտեր</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cards" element={<Cards />} />
      </Routes>
    </>
  )
}