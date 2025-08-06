import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/mode-toggle"
import { PricingCalculator } from "@/components/pricing-calculator"

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ai-tools-theme">
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg
                className="h-6 w-6 text-primary"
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
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span className="font-semibold text-lg">AI Tools Pricing</span>
            </div>
            <ModeToggle />
          </div>
        </header>
        <main className="container mx-auto py-8">
          <PricingCalculator />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App