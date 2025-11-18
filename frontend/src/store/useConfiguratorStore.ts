import { create } from 'zustand'

interface Container {
  id: string
  typeId: number
  typeName: string
  colorId: number
  colorHex: string
  position: [number, number, number]
  rotation: [number, number, number]
  stackedOnId: string | null
  isColliding?: boolean
  price?: number
  modelUrl?: string
}

interface ConfiguratorStore {
  containers: Container[]
  selectedContainerId: string | null
  selectedEnvironment: string
  photoMode: boolean
  transformMode: 'translate' | 'rotate'
  currentConfigId: string | null
  currentConfigName: string | null
  configStatus: string
  isSaving: boolean
  
  addContainer: (typeId: number, typeName: string, colorId: number, colorHex: string, price?: number, modelUrl?: string) => void
  removeContainer: (id: string) => void
  updateContainerColor: (id: string, colorId: number, colorHex: string) => void
  updateContainerTransform: (id: string, position: [number, number, number], rotation: [number, number, number], stackedOnId?: string | null) => void
  selectContainer: (id: string | null) => void
  setEnvironment: (preset: string) => void
  setPhotoMode: (enabled: boolean) => void
  setTransformMode: (mode: 'translate' | 'rotate') => void
  clearContainers: () => void
  loadPreset: (configData: any) => void
  setConfigMetadata: (id: string | null, name: string | null, status: string) => void
  setIsSaving: (saving: boolean) => void
}

export const useConfiguratorStore = create<ConfiguratorStore>((set) => ({
  containers: [],
  selectedContainerId: null,
  selectedEnvironment: 'forest',
  photoMode: false,
  transformMode: 'translate',
  currentConfigId: null,
  currentConfigName: null,
  configStatus: 'draft',
  isSaving: false,
  
  addContainer: (typeId, typeName, colorId, colorHex, price, modelUrl) => set((state) => {
    const newContainer: Container = {
      id: Math.random().toString(36).substring(7),
      typeId,
      typeName,
      colorId,
      colorHex,
      position: [state.containers.length * 7, 0, 0],
      rotation: [0, 0, 0],
      stackedOnId: null,
      price,
      modelUrl,
    }
    return { containers: [...state.containers, newContainer] }
  }),
  
  removeContainer: (id) => set((state) => ({
    containers: state.containers.filter(c => c.id !== id),
    selectedContainerId: state.selectedContainerId === id ? null : state.selectedContainerId,
  })),
  
  updateContainerColor: (id, colorId, colorHex) => set((state) => ({
    containers: state.containers.map(c =>
      c.id === id ? { ...c, colorId, colorHex } : c
    ),
  })),
  
  updateContainerTransform: (id, position, rotation, stackedOnId) => set((state) => ({
    containers: state.containers.map(c =>
      c.id === id ? { ...c, position, rotation, stackedOnId: stackedOnId !== undefined ? stackedOnId : c.stackedOnId } : c
    ),
  })),
  
  selectContainer: (id) => set({ selectedContainerId: id }),
  
  setEnvironment: (preset) => set({ selectedEnvironment: preset }),
  
  setPhotoMode: (enabled) => set({ photoMode: enabled, selectedContainerId: enabled ? null : null }),
  
  setTransformMode: (mode) => set({ transformMode: mode }),
  
  clearContainers: () => set({ containers: [], selectedContainerId: null }),
  
  loadPreset: (configData) => set(() => {
    console.log('loadPreset called with:', configData)
    const containers = configData.containers.map((c: any) => ({
      ...c,
      id: Math.random().toString(36).substring(7),
    }))
    console.log('Created containers:', containers)
    return {
      containers,
      selectedContainerId: null,
      selectedEnvironment: configData.environment || 'city',
    }
  }),
  
  setConfigMetadata: (id, name, status) => set({
    currentConfigId: id,
    currentConfigName: name,
    configStatus: status,
  }),
  
  setIsSaving: (saving) => set({ isSaving: saving }),
}))
