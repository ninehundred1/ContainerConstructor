import { useState, useEffect } from 'react'
import { useConfiguratorStore } from '../store/useConfiguratorStore'

interface Preset {
  id: string
  name: string
  description: string
  thumbnail_url: string
  category: string
  config_data: {
    containers: any[]
    environment?: string
  }
}

export default function PresetSelector({ isExpanded, setIsExpanded }: { isExpanded: boolean, setIsExpanded: (expanded: boolean) => void }) {
  const [presets, setPresets] = useState<Preset[]>([])
  const [loading, setLoading] = useState(true)
  const loadPreset = useConfiguratorStore((state) => state.loadPreset)
  const clearContainers = useConfiguratorStore((state) => state.clearContainers)

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
    fetch(`${API_URL}/api/presets/`)
      .then(res => res.json())
      .then(data => {
        setPresets(data.results || data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load presets:', err)
        setLoading(false)
      })
  }, [])

  const handleApplyPreset = async (preset: Preset) => {
    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
      await fetch(`${API_URL}/api/presets/${preset.id}/apply/`, {
        method: 'POST',
      })
      
      clearContainers()
      loadPreset(preset.config_data)
    } catch (err) {
      console.error('Failed to apply preset:', err)
    }
  }

  return (
    <div className="border-b border-gray-800">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-800 transition-colors"
      >
        <h3 className="text-base font-semibold text-white">Layout Presets</h3>
        <span className="text-gray-400">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>
      
      {isExpanded && (
        <div className="pt-2 pb-4 px-4 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="text-center text-gray-500 text-sm py-4">
              Loading presets...
            </div>
          ) : presets.length === 0 ? (
            <div className="text-center text-gray-500 text-sm py-4">
              No presets available yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleApplyPreset(preset)}
                  className="flex flex-col items-center p-3 border border-gray-700 rounded-lg hover:border-blue-500 hover:bg-gray-800 transition-colors"
                >
                  {preset.thumbnail_url ? (
                    <img
                      src={preset.thumbnail_url}
                      alt={preset.name}
                      className="w-full h-20 object-cover rounded mb-2"
                    />
                  ) : (
                    <div className="w-full h-20 bg-gray-800 rounded mb-2 flex items-center justify-center">
                      <span className="text-3xl">📦</span>
                    </div>
                  )}
                  <span className="font-medium text-sm text-center">{preset.name}</span>
                  {preset.category && (
                    <span className="text-xs text-gray-500 mt-1">{preset.category}</span>
                  )}
                  <span className="text-xs text-gray-400 mt-1">
                    {preset.config_data.containers.length} containers
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
