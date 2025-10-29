const CONTAINER_HEIGHT = 2.6
const MAX_STACK_HEIGHT = 3

interface Container {
  id: string
  position: [number, number, number]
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
