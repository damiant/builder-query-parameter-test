import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import First from './pages/First'
import Second from './pages/Second'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/first" element={<First />} />
        <Route path="/second" element={<Second />} />
        <Route path="/" element={<Navigate to="/first" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
