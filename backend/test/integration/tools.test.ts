import { describe, it, expect, beforeAll, afterAll } from '@jest/globals'
import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import tools from '../../src/routes/tools'
import { aiTools } from '../../src/data/pricing-data'
import type { Tool } from '../../src/types/tool'

describe('Tools API Integration Tests', () => {
  let server: ReturnType<typeof serve>
  const port = 3001
  const baseUrl = `http://localhost:${port}`

  beforeAll(async () => {
    const app = new Hono()
    app.use('/*', cors())
    app.route('/api/tools', tools)
    
    server = serve({
      fetch: app.fetch,
      port
    })
  })

  afterAll(() => {
    if (server) {
      server.close()
    }
  })

  describe('GET /api/tools', () => {
    it('should return all tools when no budget parameter is provided', async () => {
      const response = await fetch(`${baseUrl}/api/tools`)
      expect(response.status).toBe(200)
      
      const data = await response.json() as Tool[]
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(aiTools.length)
      expect(data).toEqual(aiTools)
    })

    it('should return filtered tools when budget parameter is provided', async () => {
      const budget = 20
      const response = await fetch(`${baseUrl}/api/tools?budget=${budget}`)
      expect(response.status).toBe(200)
      
      const data = await response.json() as Tool[]
      expect(Array.isArray(data)).toBe(true)
      data.forEach((tool) => {
        expect(tool.price).toBeLessThanOrEqual(budget)
      })
    })

    it('should return empty array when budget is 0', async () => {
      const response = await fetch(`${baseUrl}/api/tools?budget=0`)
      expect(response.status).toBe(200)
      
      const data = await response.json() as Tool[]
      expect(Array.isArray(data)).toBe(true)
      const expectedTools = aiTools.filter(t => t.price === 0)
      expect(data.length).toBe(expectedTools.length)
    })

    it('should return all tools when budget is very high', async () => {
      const response = await fetch(`${baseUrl}/api/tools?budget=1000`)
      expect(response.status).toBe(200)
      
      const data = await response.json() as Tool[]
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBe(aiTools.length)
    })

    it('should return 400 for invalid budget parameter', async () => {
      const response = await fetch(`${baseUrl}/api/tools?budget=invalid`)
      expect(response.status).toBe(400)
      
      const data = await response.json() as { error: string }
      expect(data.error).toBe('Invalid budget parameter')
    })

    it('should return 400 for negative budget', async () => {
      const response = await fetch(`${baseUrl}/api/tools?budget=-10`)
      expect(response.status).toBe(400)
      
      const data = await response.json() as { error: string }
      expect(data.error).toBe('Invalid budget parameter')
    })
  })

  describe('GET /api/tools/:id', () => {
    it('should return a specific tool by id', async () => {
      const toolId = 'github-copilot-pro'
      const response = await fetch(`${baseUrl}/api/tools/${toolId}`)
      expect(response.status).toBe(200)
      
      const data = await response.json() as Tool
      expect(data.id).toBe(toolId)
      expect(data.name).toBe('GitHub Copilot')
      expect(data.plan).toBe('Pro')
    })

    it('should return 404 for non-existent tool id', async () => {
      const response = await fetch(`${baseUrl}/api/tools/non-existent-id`)
      expect(response.status).toBe(404)
      
      const data = await response.json() as { error: string }
      expect(data.error).toBe('Tool not found')
    })
  })

  describe('CORS Headers', () => {
    it('should include proper CORS headers in response', async () => {
      const response = await fetch(`${baseUrl}/api/tools`, {
        headers: {
          'Origin': 'http://localhost:5173'
        }
      })
      
      expect(response.headers.get('access-control-allow-origin')).toBeTruthy()
    })
  })
})