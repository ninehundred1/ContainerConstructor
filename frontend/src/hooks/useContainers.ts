import { useQuery } from '@tanstack/react-query'
import { containerService } from '../services/containers'

export const useContainerTypes = () => {
  return useQuery({
    queryKey: ['containerTypes'],
    queryFn: containerService.getContainerTypes,
    staleTime: 1000 * 60 * 60,
  })
}

export const useColors = (containerType?: string) => {
  return useQuery({
    queryKey: ['colors', containerType],
    queryFn: () => containerService.getColors(containerType),
    staleTime: 1000 * 60 * 60,
  })
}

export const useInteriors = (containerType?: string) => {
  return useQuery({
    queryKey: ['interiors', containerType],
    queryFn: () => containerService.getInteriors(containerType),
    staleTime: 1000 * 60 * 60,
  })
}

export const useEnvironments = () => {
  return useQuery({
    queryKey: ['environments'],
    queryFn: containerService.getEnvironments,
    staleTime: 1000 * 60 * 60,
  })
}
