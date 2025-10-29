import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Configurator from './pages/Configurator'
import YourBuilds from './pages/YourBuilds'
import AdminSubmissions from './pages/AdminSubmissions'
import AdminModels from './pages/AdminModels'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Routes>
          <Route path="/" element={<Configurator />} />
          <Route path="/configurator" element={<Configurator />} />
          <Route path="/your-builds" element={<YourBuilds />} />
          <Route path="/admin/submissions" element={<AdminSubmissions />} />
          <Route path="/admin/models" element={<AdminModels />} />
        </Routes>
      </div>
    </Router>
  )
}

function DataPreview() {
  const { data: containerTypes, isLoading: loadingTypes, error: typesError } = useContainerTypes()
  const { data: colors, isLoading: loadingColors, error: colorsError } = useColors()
  const { data: environments, isLoading: loadingEnvs, error: envsError } = useEnvironments()

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">GH Containers - Data Preview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Container Types</h2>
            {loadingTypes && <p className="text-gray-400">Loading...</p>}
            {typesError && <p className="text-red-400">Error loading container types</p>}
            {containerTypes && (
              <ul className="space-y-2">
                {containerTypes.map((type) => (
                  <li key={type.id} className="border-l-4 border-blue-500 pl-3">
                    <h3 className="font-semibold">{type.name}</h3>
                    <p className="text-sm text-gray-400">${type.base_price}/day</p>
                    <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Color Options</h2>
            {loadingColors && <p className="text-gray-400">Loading...</p>}
            {colorsError && <p className="text-red-400">Error loading colors</p>}
            {colors && (
              <div className="grid grid-cols-5 gap-2">
                {colors.map((color) => (
                  <div key={color.id} className="text-center">
                    <div
                      className="w-12 h-12 rounded-full mx-auto mb-1 border-2 border-gray-600"
                      style={{ backgroundColor: color.hex_code }}
                      title={color.name}
                    ></div>
                    <p className="text-xs text-gray-400">{color.name}</p>
                    {color.price_modifier !== '0.00' && (
                      <p className="text-xs text-blue-400">+${color.price_modifier}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Environments</h2>
            {loadingEnvs && <p className="text-gray-400">Loading...</p>}
            {envsError && <p className="text-red-400">Error loading environments</p>}
            {environments && (
              <ul className="space-y-2">
                {environments.map((env) => (
                  <li key={env.id} className="border-l-4 border-green-500 pl-3">
                    <h3 className="font-semibold">{env.name}</h3>
                    <p className="text-xs text-gray-500">{env.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-8 p-6 bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">API Status</h2>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">Backend API:</span>{' '}
              <span className="text-blue-400">{import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}</span>
            </p>
            <p>
              <span className="font-semibold">Container Types:</span>{' '}
              <span className={containerTypes ? 'text-green-400' : 'text-yellow-400'}>
                {containerTypes ? `✓ Loaded (${containerTypes.length})` : 'Loading...'}
              </span>
            </p>
            <p>
              <span className="font-semibold">Colors:</span>{' '}
              <span className={colors ? 'text-green-400' : 'text-yellow-400'}>
                {colors ? `✓ Loaded (${colors.length})` : 'Loading...'}
              </span>
            </p>
            <p>
              <span className="font-semibold">Environments:</span>{' '}
              <span className={environments ? 'text-green-400' : 'text-yellow-400'}>
                {environments ? `✓ Loaded (${environments.length})` : 'Loading...'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
export { DataPreview }
