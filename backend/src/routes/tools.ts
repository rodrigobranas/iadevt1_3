import { Hono } from 'hono'
import { aiTools, getToolsByBudget } from '../data/pricing-data'

const tools = new Hono()

tools.get('/', (c) => {
  const budgetParam = c.req.query('budget')
  
  if (budgetParam) {
    const budget = parseFloat(budgetParam)
    if (isNaN(budget) || budget < 0) {
      return c.json({ error: 'Invalid budget parameter' }, 400)
    }
    const filteredTools = getToolsByBudget(budget)
    return c.json(filteredTools)
  }
  
  return c.json(aiTools)
})

tools.get('/:id', (c) => {
  const id = c.req.param('id')
  const tool = aiTools.find(t => t.id === id)
  
  if (!tool) {
    return c.json({ error: 'Tool not found' }, 404)
  }
  
  return c.json(tool)
})

export default tools