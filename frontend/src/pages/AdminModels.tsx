import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContainerTypes } from '../hooks/useContainers'

interface ContainerType {
  id: number
  name: string
  slug: string
  description: string
  category: number | null
  base_price: string
  dimensions_length: string
  dimensions_width: string
  dimensions_height: string
  model_url: string
  thumbnail_url: string
  is_active: boolean
}

export default function AdminModels() {
  const navigate = useNavigate()
  const { data: containerTypes, isLoading, error: loadError } = useContainerTypes()
  const [selectedModel, setSelectedModel] = useState<ContainerType | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)

  const handleEditModel = (model: ContainerType) => {
    setSelectedModel(model)
    setShowEditModal(true)
  }

  const handleSaveModel = () => {
    alert('Model editing will be implemented with API endpoints')
    setShowEditModal(false)
  }


  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">3D Model Management</h1>
          <button
            onClick={() => navigate('/configurator')}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            Back to Configurator
          </button>
        </div>

        {isLoading && (
          <p className="text-gray-400 text-center py-8">Loading models...</p>
        )}

        {loadError && (
          <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 mb-6">
            <p className="text-red-400">Failed to load models</p>
          </div>
        )}

        {!isLoading && containerTypes && (
          <>
            <div className="mb-4 flex justify-end">
              <button
                onClick={() => alert('Add model feature coming soon')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                + Add New Model
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {containerTypes.map((model) => (
                <div
                  key={model.id}
                  className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-blue-500 transition-all"
                >
                  <div className="aspect-square bg-gray-700 flex items-center justify-center">
                    {model.thumbnail_url ? (
                      <img
                        src={model.thumbnail_url}
                        alt={model.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-gray-500 text-sm">No Thumbnail</div>
                    )}
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-bold text-lg">{model.name}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2">{model.description}</p>
                    </div>

                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Price:</span>
                        <span className="font-semibold">${model.base_price}/day</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Dimensions:</span>
                        <span className="text-xs">
                          {model.dimensions_length}m × {model.dimensions_width}m × {model.dimensions_height}m
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Visibility:</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          model.is_active ? 'bg-green-600/30 text-green-400' : 'bg-red-600/30 text-red-400'
                        }`}>
                          {model.is_active ? 'Active' : 'Hidden'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-700">
                      <button
                        onClick={() => handleEditModel(model)}
                        className="w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-sm font-medium"
                      >
                        Edit Model
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {showEditModal && selectedModel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black bg-opacity-75" onClick={() => setShowEditModal(false)} />
            <div className="relative bg-gray-900 rounded-lg p-6 max-w-2xl w-full mx-4 border border-gray-700 max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-white mb-4">Edit Model: {selectedModel.name}</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    value={selectedModel.name}
                    onChange={(e) => setSelectedModel({...selectedModel, name: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                  <textarea
                    value={selectedModel.description}
                    onChange={(e) => setSelectedModel({...selectedModel, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Base Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={selectedModel.base_price}
                      onChange={(e) => setSelectedModel({...selectedModel, base_price: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Visibility</label>
                    <select
                      value={selectedModel.is_active ? 'active' : 'hidden'}
                      onChange={(e) => setSelectedModel({...selectedModel, is_active: e.target.value === 'active'})}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="active">Active</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Model URL (S3)</label>
                  <input
                    type="url"
                    value={selectedModel.model_url}
                    onChange={(e) => setSelectedModel({...selectedModel, model_url: e.target.value})}
                    placeholder="https://s3.amazonaws.com/..."
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Thumbnail URL</label>
                  <input
                    type="url"
                    value={selectedModel.thumbnail_url}
                    onChange={(e) => setSelectedModel({...selectedModel, thumbnail_url: e.target.value})}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleSaveModel}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>

                <p className="text-xs text-yellow-400 mt-4">
                  Note: Editing functionality will be connected to API endpoints in future updates.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
