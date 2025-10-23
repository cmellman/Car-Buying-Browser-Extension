export function Stats() {
  const stats = [
    { value: "$3,200", label: "Average savings per purchase" },
    { value: "10,000+", label: "Car buyers protected" },
    { value: "50,000+", label: "Dealer reviews collected" },
    { value: "4.9/5", label: "User satisfaction rating" },
  ]

  return (
    <section className="border-y border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
