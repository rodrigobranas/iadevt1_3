export interface Tool {
  id: string
  name: string
  plan: string
  price: number
  features: string[]
  color: string
}

const API_BASE_URL = 'http://localhost:3000/api'

export async function fetchTools(): Promise<Tool[]> {
  const response = await fetch(`${API_BASE_URL}/tools`)
  if (!response.ok) {
    throw new Error('Failed to fetch tools')
  }
  return response.json()
}

export async function fetchToolsByBudget(budget: number): Promise<Tool[]> {
  const response = await fetch(`${API_BASE_URL}/tools?budget=${budget}`)
  if (!response.ok) {
    throw new Error('Failed to fetch tools by budget')
  }
  return response.json()
}