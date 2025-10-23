import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Star, BookOpen, Users, TrendingDown, Shield } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: DollarSign,
      title: "Real-Time Price Comparison",
      description:
        "Instantly compare dealer prices against fair market values from multiple sources. Know if you're getting a good deal before you negotiate.",
    },
    {
      icon: Star,
      title: "Dealer & Salesperson Ratings",
      description:
        "Access community-driven ratings and reviews. See red flags before you walk in the door and find the most trustworthy dealers.",
    },
    {
      icon: BookOpen,
      title: "Buyer's Education Hub",
      description:
        "Learn negotiation tactics, financing tips, and common dealer tricks. Get contextual guidance right when you need it.",
    },
    {
      icon: Users,
      title: "Community Reports",
      description:
        "Share and read real experiences from other buyers. Report suspicious practices and help protect the community.",
    },
    {
      icon: TrendingDown,
      title: "Price History Tracking",
      description:
        "See how long a car has been listed and track price changes over time. Use this data to negotiate better deals.",
    },
    {
      icon: Shield,
      title: "Privacy Protected",
      description: "Your browsing data stays private. We never share your information with dealers or third parties.",
    },
  ]

  return (
    <section id="features" className="container py-20 md:py-32">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
          Everything you need to buy smart
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Powerful tools that work together to give you the upper hand in every car buying situation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="border-border hover:border-accent transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
