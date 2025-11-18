import { Canvas, useThree, useLoader } from '@react-three/fiber'
import { OrbitControls, Grid, useGLTF, TransformControls, Html, Environment } from '@react-three/drei'
import { useConfiguratorStore } from '../store/useConfiguratorStore'
import { useEffect, useMemo, useRef, useState, Suspense } from 'react'
import * as THREE from 'three'
import { findContainerBelow, canStack, snapToTop, hasCollision } from '../utils/stacking'

interface Container3DProps {
  id: string
  position: [number, number, number]
  rotation: [number, number, number]
  color: string
  isSelected: boolean
  isColliding?: boolean
  onClick: () => void
  onTransformChange: (position: [number, number, number], rotation: [number, number, number]) => void
  modelUrl?: string
}

function Container3D({ id, position, rotation, color, isSelected, isColliding, onClick, onTransformChange, modelUrl }: Container3DProps) {
  const defaultModelUrl = '/models/container/container1/Cargo%20Container.gltf'
  const finalModelUrl = modelUrl ? (modelUrl.startsWith('/') ? modelUrl : `/${modelUrl}`) : defaultModelUrl
  const { scene } = useGLTF(finalModelUrl)
  const groupRef = useRef<THREE.Group>(null)
  
  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true)
    cloned.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          child.material = child.material.clone()
          child.material.metalness = 0.8
          child.material.roughness = 0.2
          child.material.map = null
        }
      }
    })
    return cloned
  }, [scene])
  
  useEffect(() => {
    console.log(`Container ${id}: color=${color}, isSelected=${isSelected}, isColliding=${isColliding}`)
    clonedScene.traverse((child: any) => {
      if (child.isMesh && child.material) {
        if (isColliding) {
          child.material.color.set('#ff0000')
          child.material.emissive.set('#ff0000')
          child.material.emissiveIntensity = 0.4
        } else {
          child.material.color.set(color)
          
          if (isSelected) {
            child.material.emissive.set(color)
            child.material.emissiveIntensity = 0.2
          } else {
            child.material.emissive.set('#000000')
            child.material.emissiveIntensity = 0
          }
        }
      }
    })
  }, [clonedScene, color, isSelected, isColliding, id])
  
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.userData.containerId = id
    }
  }, [id])
  
  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <primitive
        object={clonedScene}
        scale={0.01}
        onClick={(e: any) => {
          e.stopPropagation()
          onClick()
        }}
      />
    </group>
  )
}

useGLTF.preload('/models/container/container1/Cargo%20Container.gltf')
useGLTF.preload('/models/furniture/table-chair/Old_wooden_table_and_chair.gltf')

interface LightingPreset {
  ambient: number
  sunIntensity: number
  sunPosition: [number, number, number]
  sunColor: string
  fillIntensity?: number
  fillPosition?: [number, number, number]
  backgroundColor: string
  groundColor: string
  groundTexture: 'grass' | 'asphalt' | 'sand' | 'gravel' | 'flat'
  hdriPath: string
  skyGradientTop: string
  skyGradientBottom: string
}

const lightingPresets: Record<string, LightingPreset> = {
  sunset: {
    ambient: 0.6,
    sunIntensity: 2.0,
    sunPosition: [15, 6, -10],
    sunColor: '#ffaa66',
    fillIntensity: 0.5,
    fillPosition: [-10, 4, 5],
    backgroundColor: '#2d1810',
    groundColor: '#8b7355',
    groundTexture: 'grass',
    hdriPath: '/textures/hdri/plains_sunset_1k.hdr',
    skyGradientTop: '#ff6b35',
    skyGradientBottom: '#ffa563',
  },
  forest: {
    ambient: 0.8,
    sunIntensity: 1.8,
    sunPosition: [10, 12, 5],
    sunColor: '#ffffdd',
    fillIntensity: 0.4,
    fillPosition: [-8, 8, -3],
    backgroundColor: '#e0f2f7',
    groundColor: '#f5deb3',
    groundTexture: 'sand',
    hdriPath: '/textures/hdri/spiaggia_di_mondello_1k.hdr',
    skyGradientTop: '#87ceeb',
    skyGradientBottom: '#e0f2f7',
  },
  dawn: {
    ambient: 0.7,
    sunIntensity: 1.6,
    sunPosition: [20, 10, 0],
    sunColor: '#ffe8cc',
    fillIntensity: 0.3,
    fillPosition: [-15, 6, 10],
    backgroundColor: '#f5f5f0',
    groundColor: '#e8e8e8',
    groundTexture: 'flat',
    hdriPath: '',
    skyGradientTop: '#ffffff',
    skyGradientBottom: '#f0f0f0',
  },
  night: {
    ambient: 0.2,
    sunIntensity: 0.6,
    sunPosition: [0, 15, 10],
    sunColor: '#7ba5dd',
    fillIntensity: 0.4,
    fillPosition: [-15, 5, -5],
    backgroundColor: '#050810',
    groundColor: '#1a1a2e',
    groundTexture: 'asphalt',
    hdriPath: '/textures/hdri/zwinger_night_1k.hdr',
    skyGradientTop: '#0a0f1e',
    skyGradientBottom: '#1a1f2e',
  },
}

function GroundPlane({ onClick, color, textureType }: { onClick: () => void; color: string; textureType: string }) {
  const textureNames: Record<string, string> = {
    grass: 'Grass004',
    asphalt: 'Asphalt023S',
    sand: 'Ground093C',
    gravel: 'Ground062S'
  }
  
  if (textureType === 'flat') {
    return (
      <>
        <Grid
          args={[50, 50]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#6b7280"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#4b5563"
          fadeDistance={30}
          fadeStrength={1}
          followCamera={false}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow onClick={onClick}>
          <circleGeometry args={[50, 64]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </>
    )
  }
  
  const textureName = textureNames[textureType] || 'Asphalt023S'
  
  const colorMap = useLoader(THREE.TextureLoader, `/textures/ground/${textureType}/${textureName}_1K-JPG_Color.jpg`)
  const normalMap = useLoader(THREE.TextureLoader, `/textures/ground/${textureType}/${textureName}_1K-JPG_NormalGL.jpg`)
  const roughnessMap = useLoader(THREE.TextureLoader, `/textures/ground/${textureType}/${textureName}_1K-JPG_Roughness.jpg`)
  const aoMap = useLoader(THREE.TextureLoader, `/textures/ground/${textureType}/${textureName}_1K-JPG_AmbientOcclusion.jpg`)
  
  useMemo(() => {
    [colorMap, normalMap, roughnessMap, aoMap].forEach(texture => {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(20, 20)
    })
  }, [colorMap, normalMap, roughnessMap, aoMap])
  
  return (
    <>
      <Grid
        args={[50, 50]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#6b7280"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#4b5563"
        fadeDistance={30}
        fadeStrength={1}
        followCamera={false}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow onClick={onClick}>
        <circleGeometry args={[50, 64]} />
        <meshStandardMaterial 
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={roughnessMap}
          roughness={0.9}
          aoMap={aoMap}
          aoMapIntensity={1}
          metalness={0}
        />
      </mesh>
    </>
  )
}

function SkyGradient({ top, bottom }: { top: string; bottom: string }) {
  const { scene } = useThree()
  
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const context = canvas.getContext('2d')!
    
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, top)
    gradient.addColorStop(1, bottom)
    
    context.fillStyle = gradient
    context.fillRect(0, 0, canvas.width, canvas.height)
    
    const texture = new THREE.CanvasTexture(canvas)
    scene.background = texture
    
    return () => {
      texture.dispose()
    }
  }, [top, bottom, scene])
  
  return null
}

function ContainerWithTransform({ container, isSelected, onClick, onTransformChange, transformMode, orbitRef, allContainers, isDraggingRef }: any) {
  const groupRef = useRef<THREE.Group>(null)
  const setTransformMode = useConfiguratorStore((state) => state.setTransformMode)
  const removeContainer = useConfiguratorStore((state) => state.removeContainer)
  
  useEffect(() => {
    if (groupRef.current && isSelected) {
      groupRef.current.position.set(...container.position)
      groupRef.current.rotation.set(...container.rotation)
    }
  }, [container.position, container.rotation, isSelected])
  
  return (
    <>
      <group ref={groupRef} position={container.position} rotation={container.rotation}>
        <Container3D
          id={container.id}
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          color={container.colorHex}
          isSelected={isSelected}
          isColliding={container.isColliding}
          onClick={onClick}
          onTransformChange={onTransformChange}
          modelUrl={container.modelUrl}
        />
      </group>
      
      {isSelected && groupRef.current && (
        <>
          <TransformControls
            object={groupRef.current}
            mode={transformMode}
            size={1}
            lineWidth={4}
            translationSnap={0.5}
            rotationSnap={Math.PI / 8}
            onObjectChange={() => {
            if (groupRef.current) {
              const pos = groupRef.current.position
              const rot = groupRef.current.rotation
              const newPos: [number, number, number] = [pos.x, pos.y, pos.z]
              const newRot: [number, number, number] = [rot.x, rot.y, rot.z]
              
              const belowId = findContainerBelow(newPos, allContainers, container.id)
              if (belowId) {
                const belowContainer = allContainers.find((c: any) => c.id === belowId)
                if (belowContainer && canStack(container.id, belowId, allContainers)) {
                  const snappedY = snapToTop(belowContainer.position[1])
                  newPos[1] = snappedY
                  groupRef.current.position.y = snappedY
                }
              }
              
              const collision = hasCollision(newPos, newRot, allContainers, container.id)
              
              onTransformChange(newPos, newRot, belowId, collision)
            }
          }}
          onMouseDown={() => {
            isDraggingRef.current = true
            if (orbitRef.current) orbitRef.current.enabled = false
          }}
          onMouseUp={() => {
            isDraggingRef.current = false
            if (orbitRef.current) orbitRef.current.enabled = true
          }}
          />
          
          <Html position={container.position} center>
            <div style={{ pointerEvents: 'auto', marginTop: '150px', position: 'relative', width: '200px' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setTransformMode(transformMode === 'translate' ? 'rotate' : 'translate')
                }}
                className="w-10 h-10 rounded-full bg-gray-200 shadow-lg hover:bg-gray-300 flex items-center justify-center text-lg"
                title={transformMode === 'translate' ? 'Switch to Rotate' : 'Switch to Move'}
                style={{ position: 'absolute', left: '0' }}
              >
                {transformMode === 'translate' ? '🔄' : '↔️'}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeContainer(container.id)
                }}
                className="w-10 h-10 rounded-full bg-red-500 text-white shadow-lg hover:bg-red-600 flex items-center justify-center text-lg"
                title="Delete Container"
                style={{ position: 'absolute', right: '0' }}
              >
                🗑️
              </button>
            </div>
          </Html>
        </>
      )}
    </>
  )
}

export default function Scene() {
  const containers = useConfiguratorStore((state) => state.containers)
  const selectedContainerId = useConfiguratorStore((state) => state.selectedContainerId)
  const selectContainer = useConfiguratorStore((state) => state.selectContainer)
  const updateContainerTransform = useConfiguratorStore((state) => state.updateContainerTransform)
  const selectedEnvironment = useConfiguratorStore((state) => state.selectedEnvironment)
  const transformMode = useConfiguratorStore((state) => state.transformMode)
  
  const orbitRef = useRef<any>()
  const isDraggingRef = useRef(false)
  

  const lighting = lightingPresets[selectedEnvironment] || lightingPresets.forest

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ 
          position: [10, 8, 10], 
          fov: 50 
        }}
        gl={{ 
          antialias: true,
          toneMapping: 1,
          toneMappingExposure: 1,
        }}
      >
        <ambientLight intensity={lighting.ambient} />
        <directionalLight
          position={lighting.sunPosition}
          intensity={lighting.sunIntensity}
          color={lighting.sunColor}
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
          shadow-camera-far={50}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        {lighting.fillIntensity && lighting.fillPosition && (
          <directionalLight
            position={lighting.fillPosition}
            intensity={lighting.fillIntensity}
            color={lighting.sunColor}
          />
        )}
        
        <Suspense fallback={null}>
          {lighting.hdriPath && <Environment files={lighting.hdriPath} background={true} />}
          {!lighting.hdriPath && <color attach="background" args={['#ffffff']} />}
          <GroundPlane onClick={() => selectContainer(null)} color={lighting.groundColor} textureType={lighting.groundTexture} />
        </Suspense>
        
        {containers.map((container) => (
          <ContainerWithTransform
            key={container.id}
            container={container}
            isSelected={container.id === selectedContainerId}
            onClick={() => selectContainer(container.id)}
            onTransformChange={(pos: any, rot: any, stackedOn: any, collision: any) => {
              updateContainerTransform(container.id, pos, rot, stackedOn)
              if (collision) {
                useConfiguratorStore.setState((state) => ({
                  containers: state.containers.map(c =>
                    c.id === container.id ? { ...c, isColliding: true } : c
                  )
                }))
              } else {
                useConfiguratorStore.setState((state) => ({
                  containers: state.containers.map(c =>
                    c.id === container.id ? { ...c, isColliding: false } : c
                  )
                }))
              }
            }}
            transformMode={transformMode}
            orbitRef={orbitRef}
            allContainers={containers}
            isDraggingRef={isDraggingRef}
          />
        ))}
        
        <OrbitControls
            ref={orbitRef}
            enableDamping
            dampingFactor={0.05}
            minDistance={5}
            maxDistance={50}
            maxPolarAngle={Math.PI / 2}
            target={[0, 0, 0]}
          />
      </Canvas>
    </div>
  )
}
