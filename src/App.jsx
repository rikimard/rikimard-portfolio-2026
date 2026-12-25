import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import CursorGlow from './components/CursorGlow'
import Home from './pages/Home'
import Archives from './pages/Archives'
import Project from './pages/Project'

function App() {
  const { pathname, hash } = useLocation()

  // Pindah halaman → mulai dari atas (kecuali menuju section lewat #hash)
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <>
      <CursorGlow />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archives" element={<Archives />} />
        <Route path="/projects/:slug" element={<Project />} />
        {/* Alamat lama diarahkan ke section yang sesuai di halaman utama */}
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="/experience" element={<Navigate to="/#experience" replace />} />
        <Route path="/blog" element={<Navigate to="/#skills" replace />} />
        <Route path="/skills" element={<Navigate to="/#skills" replace />} />
        <Route path="/contact" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
