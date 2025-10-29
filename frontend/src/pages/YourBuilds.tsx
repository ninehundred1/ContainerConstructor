import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { configurationService } from '../services/configurationService'

interface Configuration {
  id: string
  name: string
  status: string
  is_submitted: boolean
  created_at: string
  updated_at: string
  config_data: any
}

export default function YourBuilds() {
  const navigate = useNavigate()
  const [configs, setConfigs] = useState<Configuration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadConfigs()
  }, [])

  const loadConfigs = async () => {
    try {
      const data = await configurationService.list()
      setConfigs(data)
    } catch (err: any) {
      setError(err.message || 'Failed to load configurations')
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpenInConfigurator = (configId: string) => {
    navigate(`/configurator?config=${configId}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-600/30 text-gray-400'
      case 'submitted':
        return 'bg-green-600/30 text-green-400'
      case 'reviewed':
        return 'bg-blue-600/30 text-blue-400'
      case 'approved':
        return 'bg-purple-600/30 text-purple-400'
      case 'feedback_required':
        return 'bg-yellow-600/30 text-yellow-400'
      case 'in_progress':
        return 'bg-orange-600/30 text-orange-400'
      case 'done':
        return 'bg-emerald-600/30 text-emerald-400'
      default:
        return 'bg-gray-600/30 text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Builds</h1>
          <button
            onClick={() => navigate('/configurator')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            New Configuration
          </button>
        </div>

        {isLoading && (
          <p className="text-gray-400 text-center py-8">Loading your configurations...</p>
        )}

        {error && (
          <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {!isLoading && configs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">No configurations found. Start building!</p>
            <button
              onClick={() => navigate('/configurator')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              Create Your First Configuration
            </button>
          </div>
        )}

        {!isLoading && configs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {configs.map((config) => (
              <div
                key={config.id}
                className="bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition-all overflow-hidden"
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-lg text-white flex-1">{config.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded capitalize ${getStatusColor(config.status)}`}>
                      {config.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-400 mb-4">
                    <div className="flex justify-between">
                      <span>Created:</span>
                      <span>{new Date(config.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Updated:</span>
                      <span>{new Date(config.updated_at).toLocaleDateString()}</span>
                    </div>
                    {config.is_submitted && (
                      <div className="flex items-center gap-2 text-yellow-400">
                        <span className="text-lg">✓</span>
                        <span>Submitted for Review</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenInConfigurator(config.id)}
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors text-white font-medium"
                  >
                    Open in Configurator
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
