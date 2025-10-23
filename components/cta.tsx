import { Button } from "@/components/ui/button"
import { Chrome } from "lucide-react"

export function CTA() {
  return (
    <section className="container py-20 md:py-32">
      <div className="relative overflow-hidden rounded-3xl bg-primary p-12 md:p-20 text-center">
        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground text-balance">
            Ready to stop overpaying for cars?
          </h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Join thousands of smart buyers who are saving an average of $3,200 per purchase.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" variant="secondary" className="text-base font-semibold h-12 px-8">
              <Chrome className="mr-2 h-5 w-5" />
              Add to Chrome - Free
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70">
            Free forever • No credit card required • 10,000+ active users
          </p>
        </div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
