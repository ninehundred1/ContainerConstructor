import Scene from '../components/Scene'
import PresetSelector from '../components/PresetSelector'
import CategoryItemSelector from '../components/CategoryItemSelector'
import { SaveConfigModal } from '../components/SaveConfigModal'
import { LoadConfigModal } from '../components/LoadConfigModal'
import { ConfirmSubmitModal } from '../components/ConfirmSubmitModal'
import { useContainerTypes, useColors, useEnvironments } from '../hooks/useContainers'
import { useConfiguratorStore } from '../store/useConfiguratorStore'
import { configurationService } from '../services/configurationService'
import { formatPrice } from '../utils/format'
import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function Configurator() {
  const [searchParams] = useSearchParams()
  const { data: containerTypes } = useContainerTypes()
  const { data: colors } = useColors()
  const { data: environments } = useEnvironments()
  
  const containers = useConfiguratorStore((state) => state.containers)
  const selectedContainerId = useConfiguratorStore((state) => state.selectedContainerId)
  const selectedEnvironment = useConfiguratorStore((state) => state.selectedEnvironment)
  const photoMode = useConfiguratorStore((state) => state.photoMode)
  const transformMode = useConfiguratorStore((state) => state.transformMode)
  const currentConfigId = useConfiguratorStore((state) => state.currentConfigId)
  const currentConfigName = useConfiguratorStore((state) => state.currentConfigName)
  const configStatus = useConfiguratorStore((state) => state.configStatus)
  const addContainer = useConfiguratorStore((state) => state.addContainer)
  const removeContainer = useConfiguratorStore((state) => state.removeContainer)
  const updateContainerColor = useConfiguratorStore((state) => state.updateContainerColor)
  const selectContainer = useConfiguratorStore((state) => state.selectContainer)
  const setEnvironment = useConfiguratorStore((state) => state.setEnvironment)
  const setPhotoMode = useConfiguratorStore((state) => state.setPhotoMode)
  const setTransformMode = useConfiguratorStore((state) => state.setTransformMode)
  const setConfigMetadata = useConfiguratorStore((state) => state.setConfigMetadata)
  const loadPreset = useConfiguratorStore((state) => state.loadPreset)
  const clearContainers = useConfiguratorStore((state) => state.clearContainers)
  
  const [defaultColorId] = useState(1)
  const [defaultColorHex] = useState('#0284c7')
  const [expandedSection, setExpandedSection] = useState<'presets' | 'items' | null>(null)
  const [inventoryExpanded, setInventoryExpanded] = useState(true)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [showLoadModal, setShowLoadModal] = useState(false)
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [hasShownLoadPrompt, setHasShownLoadPrompt] = useState(false)
  const selectedItemRefs = useRef<{[key: string]: HTMLDivElement | null}>({})
  
  const selectedContainer = containers.find(c => c.id === selectedContainerId)
  
  const handleSave = async (name: string) => {
    const configData = {
      name,
      config_data: {
        containers: containers.map(c => ({
          typeId: c.typeId,
          typeName: c.typeName,
          colorId: c.colorId,
          colorHex: c.colorHex,
          position: c.position,
          rotation: c.rotation,
          price: c.price,
        })),
        environment: selectedEnvironment,
      },
    }

    if (currentConfigId) {
      const updated = await configurationService.update(currentConfigId, configData)
      setConfigMetadata(updated.id, updated.name, updated.status)
    } else {
      const created = await configurationService.create(configData)
      setConfigMetadata(created.id, created.name, created.status)
    }
    setShowSaveModal(false)
  }

  const handleUpdate = async () => {
    if (!currentConfigId || !currentConfigName) return
    
    const configData = {
      name: currentConfigName,
      config_data: {
        containers: containers.map(c => ({
          typeId: c.typeId,
          typeName: c.typeName,
          colorId: c.colorId,
          colorHex: c.colorHex,
          position: c.position,
          rotation: c.rotation,
          price: c.price,
        })),
        environment: selectedEnvironment,
      },
    }

    try {
      const updated = await configurationService.update(currentConfigId, configData)
      setConfigMetadata(updated.id, updated.name, updated.status)
      setSuccessMessage('Build updated successfully!')
      setShowSuccessMessage(true)
      setTimeout(() => setShowSuccessMessage(false), 3000)
    } catch (error) {
      console.error('Failed to update configuration:', error)
      alert('Failed to update build. Please try again.')
    }
  }

  const handleSubmit = async (comments: string, rentalStart: string, rentalEnd: string) => {
    if (!currentConfigId) {
      alert('Please save the configuration first')
      return
    }

    const submitted = await configurationService.submit(currentConfigId, comments, rentalStart, rentalEnd)
    setConfigMetadata(submitted.id, submitted.name, submitted.status)
    setShowSubmitModal(false)
    setSuccessMessage('Configuration submitted successfully!')
    setShowSuccessMessage(true)
    setTimeout(() => setShowSuccessMessage(false), 3000)
  }

  const handleLoadConfig = (config: any) => {
    loadPreset(config.config_data)
    setConfigMetadata(config.id, config.name, config.status)
    setEnvironment(config.config_data.environment || 'city')
  }

  const handleStartNew = () => {
    clearContainers()
    setConfigMetadata(null, null, 'draft')
  }
  
  useEffect(() => {
    const configId = searchParams.get('config')
    if (configId) {
      configurationService.get(configId)
        .then((config) => {
          console.log('Loaded config:', config)
          loadPreset(config.config_data)
          setConfigMetadata(config.id, config.name, config.status)
          setEnvironment(config.config_data.environment || 'city')
          setUserEmail(config.user_email || '')
          setHasShownLoadPrompt(true)
        })
        .catch((err) => {
          console.error('Failed to load config from URL:', err)
        })
    }
  }, [searchParams, loadPreset, setConfigMetadata, setEnvironment])

  useEffect(() => {
    if (selectedContainerId && selectedItemRefs.current[selectedContainerId]) {
      selectedItemRefs.current[selectedContainerId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      })
    }
  }, [selectedContainerId])

  return (
    <div className="h-screen flex">
      <div className="flex-1 relative">
        <Scene />
        
        <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm text-white p-4 rounded-lg shadow-xl max-w-md">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1">
              <h2 className="text-lg font-bold">
                {currentConfigName || 'New Build'}
              </h2>
              {configStatus !== 'draft' && (
                <span className="text-xs text-gray-400 capitalize">
                  ({configStatus})
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  selectContainer(null)
                  if (currentConfigId) {
                    handleUpdate()
                  } else {
                    setShowSaveModal(true)
                  }
                }}
                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
              >
                {currentConfigId ? 'Update' : 'Save'}
              </button>
              {currentConfigId && configStatus !== 'submitted' && (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
                >
                  Submit
                </button>
              )}
            </div>
          </div>
          <p className="text-sm text-gray-400">
            {photoMode ? 'Photo Mode Active' : 'Use mouse to orbit • Scroll to zoom'}
          </p>
        </div>
        
        <SaveConfigModal
          isOpen={showSaveModal}
          onClose={() => setShowSaveModal(false)}
          onSave={handleSave}
          initialName={currentConfigName || ''}
        />

        <LoadConfigModal
          isOpen={showLoadModal}
          onClose={() => setShowLoadModal(false)}
          onLoad={handleLoadConfig}
          onStartNew={handleStartNew}
        />

        <ConfirmSubmitModal
          isOpen={showSubmitModal}
          onClose={() => setShowSubmitModal(false)}
          onConfirm={handleSubmit}
          userEmail={userEmail}
          dailyTotal={containers.reduce((sum, c) => sum + (c.price || 0), 0)}
        />

        {showSuccessMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="bg-green-600 text-white px-8 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-fade-in">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium text-lg">{successMessage}</span>
            </div>
          </div>
        )}
        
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
        
        {containers.length > 0 && (
          <div className="absolute bottom-4 left-4 bg-gray-900/90 backdrop-blur-sm text-white rounded-lg shadow-xl w-64">
            <button
              onClick={() => setInventoryExpanded(!inventoryExpanded)}
              className="w-full p-3 flex justify-between items-center hover:bg-gray-800/50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-bold">Total</h3>
                <div className="text-lg font-bold text-green-400">
                  ${formatPrice(containers.reduce((sum, c) => sum + (c.price || 0), 0))}/day
                </div>
              </div>
              <span className="text-gray-400 text-sm">
                {inventoryExpanded ? '▼' : '▲'}
              </span>
            </button>
            
            {inventoryExpanded && (
              <div className="px-3 pb-3">
                <p className="text-xs text-gray-400 mb-2">{containers.length} item{containers.length !== 1 ? 's' : ''}</p>
                
                <div className="max-h-48 overflow-y-auto space-y-1">
                  {containers.map((container) => (
                    <div 
                      key={container.id}
                      ref={(el) => selectedItemRefs.current[container.id] = el}
                      className={`flex items-center justify-between py-1 px-2 rounded text-xs transition-colors cursor-pointer ${
                        selectedContainerId === container.id 
                          ? 'bg-blue-600/50 border border-blue-500' 
                          : 'bg-gray-800/50 hover:bg-gray-700/50'
                      }`}
                      onClick={() => selectContainer(container.id)}
                    >
                      <div className="flex-1 min-w-0 mr-2">
                        <div className="font-medium truncate">{container.typeName}</div>
                        <div className="text-gray-400">${formatPrice(container.price || 0)}</div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          removeContainer(container.id)
                        }}
                        className="text-red-400 hover:text-red-300 transition-colors text-sm"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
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
              
              <div>
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Change Color</h4>
                <div className="grid grid-cols-5 gap-2">
                  {colors?.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => updateContainerColor(selectedContainer.id, color.id, color.hex_code)}
                      className={`w-10 h-10 rounded-full border-2 transition-all border-gray-600 hover:border-white cursor-pointer ${selectedContainer.colorHex === color.hex_code ? 'ring-2 ring-white ring-offset-2 ring-offset-blue-900/30' : ''}`}
                      style={{ backgroundColor: color.hex_code }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <PresetSelector 
            isExpanded={expandedSection === 'presets'} 
            setIsExpanded={(expanded) => setExpandedSection(expanded ? 'presets' : null)} 
          />
          
          <CategoryItemSelector 
            isExpanded={expandedSection === 'items'} 
            setIsExpanded={(expanded) => setExpandedSection(expanded ? 'items' : null)} 
          />

          <div>
            <h3 className="text-base font-semibold text-white mb-3">Environment</h3>
            <select
              value={selectedEnvironment}
              onChange={(e) => setEnvironment(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white hover:border-blue-500 focus:border-blue-500 focus:outline-none transition-colors"
            >
              {environments?.map((env) => {
                const presetMap: Record<string, string> = {
                  'Urban Rooftop': 'city',
                  'Park & Garden': 'sunset',
                  'Beachside': 'forest',
                  'Studio White': 'dawn',
                  'Night City': 'night',
                }
                const preset = presetMap[env.name] || 'city'
                
                return (
                  <option key={env.id} value={preset}>
                    {env.name}
                  </option>
                )
              })}
            </select>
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
