import React from 'react'

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>GH Containers</h1>
      <p>3D Container Configurator - Coming Soon</p>
      <p style={{ color: '#666' }}>
        Backend API: {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}
      </p>
    </div>
  )
}

export default App
