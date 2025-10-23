import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Chrome } from "lucide-react"

export function Hero() {
  return (
    <section className="container py-20 md:py-32">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <Badge variant="secondary" className="w-fit">
            Free Chrome Extension
          </Badge>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Stop overpaying for your next car
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
            Get instant price comparisons, dealer ratings, and expert guidance while you shop. Level the playing field
            and buy with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-base font-semibold h-12 px-8">
              <Chrome className="mr-2 h-5 w-5" />
              Add to Chrome - Free
            </Button>
            <Button size="lg" variant="outline" className="text-base font-semibold h-12 px-8 bg-transparent">
              Watch Demo
            </Button>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-8 w-8 rounded-full bg-muted border-2 border-background" />
                ))}
              </div>
              <span>10,000+ users</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★★★★★</span>
              <span>4.9/5 rating</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <h3 className="font-semibold text-card-foreground">2024 Honda Accord</h3>
                <Badge variant="secondary">Analyzing...</Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">Dealer Price</span>
                  <span className="font-semibold text-card-foreground">$32,500</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-accent/10 border border-accent">
                  <span className="text-sm font-medium text-accent-foreground">Fair Market Value</span>
                  <span className="font-bold text-accent-foreground">$29,800</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-chart-3/10">
                  <span className="text-sm font-medium">You Could Save</span>
                  <span className="font-bold text-lg text-chart-3">$2,700</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Dealer Rating</span>
                  <span className="text-sm font-medium text-card-foreground">3.2/5.0</span>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-2 flex-1 rounded-full bg-accent" />
                  ))}
                  {[4, 5].map((i) => (
                    <div key={i} className="h-2 flex-1 rounded-full bg-muted" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Based on 127 community reviews</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  )
}
