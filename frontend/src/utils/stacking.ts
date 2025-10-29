const CONTAINER_HEIGHT = 2.6
const MAX_STACK_HEIGHT = 3

interface Container {
  id: string
  position: [number, number, number]
  rotation: [number, number, number]
  stackedOnId: string | null
}

export function checkOverlap2D(
  pos1: [number, number, number],
  pos2: [number, number, number],
  threshold: number = 3.0
): boolean {
  const dx = Math.abs(pos1[0] - pos2[0])
  const dz = Math.abs(pos1[2] - pos2[2])
  return dx < threshold && dz < threshold
}

export function findContainerBelow(
  currentPos: [number, number, number],
  containers: Container[],
  currentId: string
): string | null {
  for (const container of containers) {
    if (container.id === currentId) continue
    
    const yDiff = currentPos[1] - container.position[1]
    const isAbove = yDiff > 1.5 && yDiff < 4.0
    
    if (isAbove && checkOverlap2D(currentPos, container.position)) {
      return container.id
    }
  }
  return null
}

export function calculateStackHeight(
  containerId: string,
  containers: Container[]
): number {
  let height = 1
  let current = containers.find(c => c.id === containerId)
  
  while (current?.stackedOnId) {
    height++
    current = containers.find(c => c.id === current?.stackedOnId)
    if (height > 10) break
  }
  
  return height
}

export function canStack(
  containerId: string,
  targetId: string,
  containers: Container[]
): boolean {
  const targetHeight = calculateStackHeight(targetId, containers)
  return targetHeight < MAX_STACK_HEIGHT
}

export function snapToTop(baseY: number): number {
  return baseY + CONTAINER_HEIGHT
}

const CONTAINER_WIDTH = 2.4
const CONTAINER_LENGTH = 6.0

export function checkCollision(
  pos1: [number, number, number],
  pos2: [number, number, number],
  rot1: [number, number, number] = [0, 0, 0],
  rot2: [number, number, number] = [0, 0, 0]
): boolean {
  const tolerance = 0.1
  const halfWidth = CONTAINER_WIDTH / 2
  const halfLength = CONTAINER_LENGTH / 2
  
  const yDiff = Math.abs(pos1[1] - pos2[1])
  if (yDiff > CONTAINER_HEIGHT - 0.5) {
    return false
  }
  
  if (rot1[1] === 0 && rot2[1] === 0) {
    const minX1 = pos1[0] - halfLength
    const maxX1 = pos1[0] + halfLength
    const minZ1 = pos1[2] - halfWidth
    const maxZ1 = pos1[2] + halfWidth
    
    const minX2 = pos2[0] - halfLength
    const maxX2 = pos2[0] + halfLength
    const minZ2 = pos2[2] - halfWidth
    const maxZ2 = pos2[2] + halfWidth
    
    const overlapX = maxX1 > minX2 + tolerance && minX1 < maxX2 - tolerance
    const overlapZ = maxZ1 > minZ2 + tolerance && minZ1 < maxZ2 - tolerance
    
    return overlapX && overlapZ
  }
  
  const dx = Math.abs(pos1[0] - pos2[0])
  const dz = Math.abs(pos1[2] - pos2[2])
  const minDistance = Math.max(CONTAINER_WIDTH, CONTAINER_LENGTH) + tolerance
  
  return dx < minDistance && dz < minDistance
}

export function hasCollision(
  position: [number, number, number],
  rotation: [number, number, number],
  containers: Container[],
  excludeId: string
): boolean {
  for (const container of containers) {
    if (container.id === excludeId) continue
    
    if (checkCollision(position, container.position, rotation, container.rotation)) {
      return true
    }
  }
  return false
}
