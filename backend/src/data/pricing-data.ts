import type { Tool } from '../types/tool'

export const aiTools: Tool[] = [
  {
    id: "github-copilot-free",
    name: "GitHub Copilot",
    plan: "Free",
    price: 0,
    features: [
      "50 chat/agent requests per month",
      "2000 completions per month",
      "Limited models"
    ],
    color: "chart-1"
  },
  {
    id: "cursor-free",
    name: "Cursor",
    plan: "Free (2-week trial)",
    price: 0,
    features: [
      "2000 completions",
      "Limited GPT-4.1 access",
      "Basic features"
    ],
    color: "chart-4"
  },
  {
    id: "github-copilot-pro",
    name: "GitHub Copilot",
    plan: "Pro",
    price: 10,
    features: [
      "300 requests per month",
      "Unlimited completions",
      "Some advanced models"
    ],
    color: "chart-1"
  },
  {
    id: "claude-code-pro",
    name: "Claude Code",
    plan: "Pro",
    price: 17,
    features: [
      "40-80 hours/week usage",
      "Sonnet 3.5/3.7/4 models",
      "Full IDE integration"
    ],
    color: "chart-3"
  },
  {
    id: "github-copilot-business",
    name: "GitHub Copilot",
    plan: "Business",
    price: 19,
    features: [
      "Data privacy",
      "Corporate features",
      "Team management"
    ],
    color: "chart-1"
  },
  {
    id: "cursor-pro",
    name: "Cursor",
    plan: "Pro",
    price: 20,
    features: [
      "~650 GPT-4.1 requests",
      "~225 Claude 4 Sonnet requests",
      "Advanced features"
    ],
    color: "chart-4"
  },
  {
    id: "github-copilot-pro-plus",
    name: "GitHub Copilot",
    plan: "Pro+",
    price: 39,
    features: [
      "1500 requests per month",
      "Access to o3 and Claude Opus 4",
      "Advanced models"
    ],
    color: "chart-1"
  },
  {
    id: "github-copilot-enterprise",
    name: "GitHub Copilot",
    plan: "Enterprise",
    price: 39,
    features: [
      "1000 requests per month",
      "Advanced models",
      "Enterprise features"
    ],
    color: "chart-1"
  },
  {
    id: "cursor-teams",
    name: "Cursor",
    plan: "Teams",
    price: 40,
    features: [
      "500 requests per user",
      "Additional usage fees",
      "Team collaboration"
    ],
    color: "chart-4"
  },
  {
    id: "cursor-pro-plus",
    name: "Cursor",
    plan: "Pro+",
    price: 60,
    features: [
      "~1,950 GPT-4.1 requests",
      "~675 Claude 4 Sonnet requests",
      "Premium features"
    ],
    color: "chart-4"
  },
  {
    id: "claude-code-max-5x",
    name: "Claude Code",
    plan: "Max 5x",
    price: 100,
    features: [
      "140-280 hours/week Sonnet 4",
      "15-35 hours/week Opus 4",
      "Priority access"
    ],
    color: "chart-3"
  },
  {
    id: "claude-code-max-20x",
    name: "Claude Code",
    plan: "Max 20x",
    price: 200,
    features: [
      "240-480 hours/week Sonnet 4",
      "24-48 hours/week Opus 4",
      "Maximum capacity"
    ],
    color: "chart-3"
  },
  {
    id: "cursor-ultra",
    name: "Cursor",
    plan: "Ultra",
    price: 200,
    features: [
      "~13,000 GPT-4.1 requests",
      "~4,500 Claude 4 Sonnet requests",
      "Ultimate package"
    ],
    color: "chart-4"
  }
]

export function getToolsByBudget(budget: number): Tool[] {
  return aiTools.filter(tool => tool.price <= budget)
    .sort((a, b) => b.price - a.price)
}