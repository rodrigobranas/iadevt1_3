import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { ToolCard } from "@/components/tool-card"
import { useToolsByBudget } from "@/hooks/use-tools"
import { RefreshCw } from "lucide-react"

export function PricingCalculator() {
  const [budget, setBudget] = useState(20)
  const { data: availableTools = [], isLoading, error, refetch, isFetching } = useToolsByBudget(budget)

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          AI Development Tools Pricing Calculator
        </h1>
        <p className="text-xl text-muted-foreground">
          Find the perfect AI coding assistant for your budget
        </p>
      </div>

      <div className="space-y-6 bg-card p-6 rounded-lg border">
        <div className="space-y-2">
          <label htmlFor="budget-slider" className="text-sm font-medium">
            Select your monthly budget
          </label>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>$0</span>
            <span>$200</span>
          </div>
        </div>
        
        <Slider
          id="budget-slider"
          min={0}
          max={200}
          step={1}
          value={[budget]}
          onValueChange={(value) => setBudget(value[0])}
          className="w-full"
        />
        
        <div className="text-center">
          <div className="text-5xl font-bold text-primary">
            ${budget}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            per month
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Available Tools
          </h2>
          <div className="flex items-center gap-4">
            {!isLoading && !error && (
              <span className="text-sm text-muted-foreground">
                {availableTools.length} {availableTools.length === 1 ? 'option' : 'options'} within budget
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
              <span className="ml-2">Refresh</span>
            </Button>
          </div>
        </div>
        
        {isLoading ? (
          <div className="text-center py-12 bg-muted/10 rounded-lg border border-dashed">
            <p className="text-muted-foreground">Loading tools...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-destructive/10 rounded-lg border border-destructive/20">
            <p className="text-destructive">Failed to load tools. Please try again.</p>
          </div>
        ) : availableTools.length === 0 ? (
          <div className="text-center py-12 bg-muted/10 rounded-lg border border-dashed">
            <p className="text-muted-foreground">
              No tools available at this price point. Try increasing your budget.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </div>

      <div className="text-center text-sm text-muted-foreground pt-8 border-t">
        <p>
          Prices are based on monthly subscriptions. Some tools may offer annual discounts.
        </p>
        <p className="mt-2">
          Data sourced from official pricing pages as of 2025.
        </p>
      </div>
    </div>
  )
}