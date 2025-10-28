import Scene from '../components/Scene'
import { useContainerTypes, useColors, useEnvironments } from '../hooks/useContainers'
import { useConfiguratorStore } from '../store/useConfiguratorStore'
import { useState } from 'react'

export default function Configurator() {
  const { data: containerTypes } = useContainerTypes()
  const { data: colors } = useColors()
  const { data: environments } = useEnvironments()
  
  const containers = useConfiguratorStore((state) => state.containers)
  const selectedContainerId = useConfiguratorStore((state) => state.selectedContainerId)
  const selectedEnvironment = useConfiguratorStore((state) => state.selectedEnvironment)
  const photoMode = useConfiguratorStore((state) => state.photoMode)
  const transformMode = useConfiguratorStore((state) => state.transformMode)
  const addContainer = useConfiguratorStore((state) => state.addContainer)
  const removeContainer = useConfiguratorStore((state) => state.removeContainer)
  const updateContainerColor = useConfiguratorStore((state) => state.updateContainerColor)
  const setEnvironment = useConfiguratorStore((state) => state.setEnvironment)
  const setPhotoMode = useConfiguratorStore((state) => state.setPhotoMode)
  const setTransformMode = useConfiguratorStore((state) => state.setTransformMode)
  
  const [defaultColorId] = useState(1)
  const [defaultColorHex] = useState('#0284c7')
  
  const selectedContainer = containers.find(c => c.id === selectedContainerId)

  return (
    <div className="h-screen flex">
      <div className="flex-1 relative">
        <Scene />
        
        <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm text-white p-4 rounded-lg shadow-xl">
          <h2 className="text-lg font-bold mb-2">3D Configurator</h2>
          <p className="text-sm text-gray-400">
            {photoMode ? 'Photo Mode Active' : 'Use mouse to orbit • Scroll to zoom'}
          </p>
        </div>
        
        <button
          onClick={() => setPhotoMode(!photoMode)}
          className={`absolute top-4 right-4 px-4 py-2 rounded-lg shadow-xl transition-colors ${
            photoMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-900/90 hover:bg-gray-800 text-white backdrop-blur-sm'
          }`}
        >
          {photoMode ? '📷 Exit Photo Mode' : '📷 Photo Mode'}
        </button>
      </div>

      <div className="w-80 bg-gray-900 text-white p-6 overflow-y-auto border-l border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Configure</h2>
        
        <div className="space-y-6">
          {selectedContainer && (
            <div className="p-4 bg-blue-900/30 border border-blue-500 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-400">Selected</div>
                  <div className="font-semibold">{selectedContainer.typeName}</div>
                </div>
                <button
                  onClick={() => removeContainer(selectedContainer.id)}
                  className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition-colors"
                >
                  Remove
                </button>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setTransformMode('translate')}
                  className={`flex-1 px-3 py-2 rounded text-sm transition-colors ${
                    transformMode === 'translate'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  ↔ Move
                </button>
                <button
                  onClick={() => setTransformMode('rotate')}
                  className={`flex-1 px-3 py-2 rounded text-sm transition-colors ${
                    transformMode === 'rotate'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  ↻ Rotate
                </button>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-3">Add Container Type</h3>
            <div className="space-y-2">
              {containerTypes?.map((type) => (
                <button
                  key={type.id}
                  onClick={() => addContainer(type.id, type.name, defaultColorId, defaultColorHex)}
                  className="w-full text-left p-3 bg-gray-800 hover:bg-blue-900 rounded-lg transition-colors border border-gray-700 hover:border-blue-500"
                >
                  <div className="font-semibold">{type.name}</div>
                  <div className="text-sm text-gray-400">${type.base_price}/day</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-3">
              {selectedContainer ? 'Change Color' : 'Colors'}
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {colors?.map((color) => (
                <button
                  key={color.id}
                  onClick={() => selectedContainer && updateContainerColor(selectedContainer.id, color.id, color.hex_code)}
                  disabled={!selectedContainer}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedContainer
                      ? 'border-gray-600 hover:border-white cursor-pointer'
                      : 'border-gray-800 opacity-50 cursor-not-allowed'
                  } ${selectedContainer?.colorHex === color.hex_code ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900' : ''}`}
                  style={{ backgroundColor: color.hex_code }}
                  title={color.name}
                />
              ))}
            </div>
            {!selectedContainer && (
              <p className="text-xs text-gray-500 mt-2">Select a container to change its color</p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-3">Environments</h3>
            <div className="space-y-2">
              {environments?.map((env) => {
                const presetMap: Record<string, string> = {
                  'Urban Rooftop': 'city',
                  'Park & Garden': 'sunset',
                  'Beachside': 'forest',
                  'Studio White': 'dawn',
                  'Night City': 'night',
                }
                const preset = presetMap[env.name] || 'city'
                
                const isActive = selectedEnvironment === preset
                
                return (
                  <button
                    key={env.id}
                    onClick={() => setEnvironment(preset)}
                    className={`w-full text-left p-3 rounded-lg transition-colors text-sm border ${
                      isActive
                        ? 'bg-blue-900 border-blue-500 text-white'
                        : 'bg-gray-800 border-gray-700 hover:bg-gray-700 hover:border-blue-500'
                    }`}
                  >
                    {env.name}
                  </button>
                )
              })}
            </div>
          </div>

          {containers.length > 0 && (
            <div className="pt-4 border-t border-gray-800">
              <div className="text-sm text-gray-400 mb-2">Total Containers: {containers.length}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
