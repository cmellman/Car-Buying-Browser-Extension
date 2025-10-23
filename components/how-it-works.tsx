import { Badge } from "@/components/ui/badge"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Install the Extension",
      description: "Add CarBuyer's Ally to Chrome in seconds. No account required to get started.",
    },
    {
      number: "02",
      title: "Browse Car Listings",
      description: "Visit any dealer website or listing platform. Our extension automatically activates.",
    },
    {
      number: "03",
      title: "Get Instant Insights",
      description: "See price comparisons, dealer ratings, and expert tips in a convenient sidebar.",
    },
    {
      number: "04",
      title: "Buy with Confidence",
      description: "Armed with data and knowledge, negotiate the best deal and avoid common pitfalls.",
    },
  ]

  return (
    <section id="how-it-works" className="bg-muted/30 py-20 md:py-32">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="mb-2">
            Simple Process
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">How it works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Get started in minutes and start saving thousands on your next car purchase.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="space-y-4">
                <div className="text-6xl font-bold text-primary/20">{step.number}</div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
