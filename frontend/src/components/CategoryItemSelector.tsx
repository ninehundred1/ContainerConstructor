import { useState, useEffect } from 'react'
import { useConfiguratorStore } from '../store/useConfiguratorStore'
import { formatPrice } from '../utils/format'

interface Category {
  id: number
  name: string
  slug: string
  description: string
  item_count: number
}

interface Item {
  id: number
  name: string
  slug: string
  description: string
  base_price: string
  thumbnail_url: string
  category_name: string
}

export default function CategoryItemSelector({ isExpanded, setIsExpanded }: { isExpanded: boolean, setIsExpanded: (expanded: boolean) => void }) {
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [items, setItems] = useState<{ containers: Item[], props: Item[] }>({ containers: [], props: [] })
  const [loading, setLoading] = useState(true)
  const [itemsLoading, setItemsLoading] = useState(false)
  
  const addContainer = useConfiguratorStore((state) => state.addContainer)
  const [defaultColorId] = useState(1)
  const [defaultColorHex] = useState('#0284c7')

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
    fetch(`${API_URL}/api/categories/`)
      .then(res => res.json())
      .then(data => {
        setCategories(data.results || data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load categories:', err)
        setLoading(false)
      })
  }, [])

  const handleCategorySelect = async (category: Category) => {
    setSelectedCategory(category)
    setItemsLoading(true)
    
    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
      const res = await fetch(`${API_URL}/api/categories/${category.id}/items/`)
      const data = await res.json()
      setItems(data)
      setItemsLoading(false)
    } catch (err) {
      console.error('Failed to load items:', err)
      setItemsLoading(false)
    }
  }

  const handleAddItem = (item: Item) => {
    addContainer(item.id, item.name, defaultColorId, defaultColorHex, parseFloat(item.base_price), item.model_url)
  }

  return (
    <div className="border-b border-gray-800">
      <button
        onClick={() => {
          if (isExpanded && selectedCategory) {
            setSelectedCategory(null)
          } else {
            if (!isExpanded) {
              setSelectedCategory(null)
            }
            setIsExpanded(!isExpanded)
          }
        }}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-800 transition-colors"
      >
        <h3 className="text-base font-semibold text-white">+ Add Items</h3>
        <span className="text-gray-400">
          {isExpanded ? '▼' : '▶'}
        </span>
      </button>
      
      {isExpanded && (
        <div className="pb-4 px-4">
          {selectedCategory && (
            <h4 className="text-sm font-semibold text-gray-300 mb-3 text-center">{selectedCategory.name}</h4>
          )}
          
          {!selectedCategory ? (
            // Category selection view
            <div>
              {loading ? (
                <div className="text-center text-gray-500 text-sm py-4">
                  Loading categories...
                </div>
              ) : (
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategorySelect(category)}
                      className="w-full text-left px-3 py-2 hover:bg-gray-800 rounded transition-colors"
                    >
                      <span className="font-semibold text-sm text-gray-300">{category.name}</span>
                      <span className="text-xs text-gray-500 ml-1">({category.item_count})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Item selection view
            <div>
              
              {itemsLoading ? (
                <div className="text-center text-gray-500 text-sm py-4">
                  Loading items...
                </div>
              ) : (
                <div className="max-h-96 overflow-y-auto">
                  {(items.containers.length > 0 || items.props.length > 0) ? (
                    <div className="grid grid-cols-2 gap-3">
                      {items.containers.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleAddItem(item)}
                          className="flex flex-col p-3 border border-gray-700 rounded-lg hover:border-blue-500 hover:bg-gray-800 transition-colors"
                        >
                          <div className="aspect-square bg-gray-800 rounded mb-2 overflow-hidden">
                            {item.thumbnail_url ? (
                              <img src={item.thumbnail_url} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-600">
                                📦
                              </div>
                            )}
                          </div>
                          <div className="text-sm font-medium text-white text-center line-clamp-2 min-h-[2.5rem]">{item.name}</div>
                          <div className="text-xs text-gray-400 text-center">${formatPrice(parseFloat(item.base_price))}/day</div>
                        </button>
                      ))}
                      
                      {items.props.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleAddItem(item)}
                          className="flex flex-col p-3 border border-gray-700 rounded-lg hover:border-blue-500 hover:bg-gray-800 transition-colors"
                        >
                          <div className="aspect-square bg-gray-800 rounded mb-2 overflow-hidden">
                            {item.thumbnail_url ? (
                              <img src={item.thumbnail_url} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-600">
                                🔧
                              </div>
                            )}
                          </div>
                          <div className="text-sm font-medium text-white text-center line-clamp-2 min-h-[2.5rem]">{item.name}</div>
                          <div className="text-xs text-gray-400 text-center">${formatPrice(parseFloat(item.base_price))}</div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 text-sm py-4">
                      No items in this category yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
