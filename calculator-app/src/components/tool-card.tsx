import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Tool } from "@/api/tools-api"

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Card className="h-full transition-all hover:shadow-lg hover:scale-105">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{tool.name}</CardTitle>
            <CardDescription className="mt-1">{tool.plan}</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">
              ${tool.price}
              <span className="text-sm font-normal text-muted-foreground">/mo</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {tool.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <svg
                className={`mr-2 h-4 w-4 text-${tool.color} shrink-0 mt-0.5`}
                fill="none"
                height="24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}