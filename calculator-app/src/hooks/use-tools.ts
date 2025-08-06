import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchTools, fetchToolsByBudget } from '@/api/tools-api'

export function useTools() {
  return useQuery({
    queryKey: ['tools'],
    queryFn: fetchTools,
    staleTime: 10 * 60 * 1000
  })
}

export function useToolsByBudget(budget: number) {
  return useQuery({
    queryKey: ['tools', 'budget', budget],
    queryFn: () => fetchToolsByBudget(budget),
    staleTime: 5 * 60 * 1000
  })
}

export function useInvalidateTools() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tools'] })
    }
  })
}