import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function BuyersGuidePage() {
  const tips = [
    {
      category: "Negotiation",
      importance: "Critical",
      title: "Never Negotiate on Monthly Payment",
      content:
        "Always negotiate the total price of the vehicle, not the monthly payment. Dealers can manipulate loan terms to make any payment work while increasing the total cost.",
      icon: "💰",
    },
    {
      category: "Inspection",
      importance: "High",
      title: "Get an Independent Inspection",
      content:
        "Always have a trusted mechanic inspect used vehicles before purchase. The $100-200 cost can save you thousands in hidden repairs.",
      icon: "🔍",
    },
    {
      category: "Financing",
      importance: "High",
      title: "Get Pre-Approved Financing",
      content:
        "Secure financing from your bank or credit union before visiting dealers. This gives you leverage and a baseline to compare dealer financing.",
      icon: "🏦",
    },
    {
      category: "Fees",
      importance: "Critical",
      title: "Question Every Fee",
      content:
        "Dealer fees beyond tax, title, and registration are often negotiable or unnecessary. Ask for itemized breakdown and challenge questionable charges.",
      icon: "📋",
    },
    {
      category: "Timing",
      importance: "Medium",
      title: "Shop at Month/Quarter End",
      content:
        "Dealers have sales quotas. Shopping at the end of the month or quarter can give you more negotiating power.",
      icon: "📅",
    },
    {
      category: "Research",
      importance: "Critical",
      title: "Know the Market Value",
      content:
        "Research the fair market value using KBB, Edmunds, and recent sales data. Walk away from deals significantly above market.",
      icon: "📊",
    },
    {
      category: "Documentation",
      importance: "High",
      title: "Read Everything Before Signing",
      content:
        "Never sign documents without reading them completely. Take your time and ask questions about anything unclear.",
      icon: "📄",
    },
    {
      category: "Pressure",
      importance: "Critical",
      title: "Be Willing to Walk Away",
      content:
        "Your most powerful negotiating tool is the ability to walk away. Never feel pressured to make a decision on the spot.",
      icon: "🚶",
    },
  ]

  const redFlags = [
    "Dealer refuses to provide vehicle history report",
    'Pressure to "buy today" with limited-time offers',
    "Fees that appear only at signing",
    "Refusal to allow independent inspection",
    'Advertised car is "just sold" but similar one available',
    "Monthly payment focus instead of total price",
    "Rushed paperwork or signing process",
    "Vague answers about vehicle condition or history",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-balance">Car Buyer's Guide</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Essential tips to protect yourself and get the best deal
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Essential Tips</h2>
          <div className="grid gap-6">
            {tips.map((tip, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{tip.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{tip.title}</h3>
                      <Badge variant={tip.importance === "Critical" ? "destructive" : "secondary"}>
                        {tip.importance}
                      </Badge>
                      <Badge variant="outline">{tip.category}</Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{tip.content}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-destructive">🚩 Red Flags to Watch For</h2>
          <Card className="p-6">
            <ul className="space-y-3">
              {redFlags.map((flag, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-destructive mt-1">⚠️</span>
                  <span className="text-muted-foreground">{flag}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="text-center">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Remember: You Have the Power</h3>
            <p className="text-lg text-muted-foreground text-balance">
              As a buyer, you control the transaction. Take your time, do your research, and never feel pressured to
              make a decision you're not comfortable with. There will always be another car.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
