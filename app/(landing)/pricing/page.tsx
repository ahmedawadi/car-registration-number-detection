"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import { LandingHeader } from "@/components/landing/header"
import { LandingFooter } from "@/components/landing/footer"

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small businesses and individuals",
      price: "$30",
      images: "40",
      period: "/month",
      features: [
        { text: "40 image detections per day", included: true },
        { text: "Up to 1,200 images per month", included: true },
        { text: "Basic analytics dashboard", included: true },
        { text: "Email support", included: true },
        { text: "Web dashboard access", included: true },
        { text: "API access", included: true },
        { text: "Priority support", included: false },
        { text: "Advanced reports & exports", included: false },
      ],
      cta: "Start Free Trial",
      highlighted: false,
    },
    {
      name: "Professional",
      description: "For growing operations and agencies",
      price: "$50",
      images: "70",
      period: "/month",
      features: [
        { text: "70 image detections per day", included: true },
        { text: "Up to 2,100 images per month", included: true },
        { text: "Advanced analytics & reports", included: true },
        { text: "Priority email & chat support", included: true },
        { text: "API rate limit: 100/sec", included: true },
        { text: "Batch processing capability", included: true },
        { text: "Custom integrations", included: true },
        { text: "Data export & backup", included: true },
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "For large-scale operations and departments",
      price: "$199",
      images: "1000",
      period: "/month",
      features: [
        { text: "1,000 image detections per day", included: true },
        { text: "Up to 30,000 images per month", included: true },
        { text: "Real-time analytics dashboard", included: true },
        { text: "24/7 dedicated support team", included: true },
        { text: "Unlimited API rate", included: true },
        { text: "On-premise deployment option", included: true },
        { text: "99.95% SLA guarantee", included: true },
        { text: "Advanced security & compliance", included: true },
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />

      {/* Pricing Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-block mb-8">
            <div className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
              <p className="text-sm text-primary">TRANSPARENT PRICING</p>
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Choose the perfect plan for your detection needs. Scale anytime. Cancel anytime. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, i) => (
            <Card
              key={i}
              className={`relative flex flex-col transition-all ${
                plan.highlighted
                  ? "border-primary bg-gradient-to-br from-card via-card to-primary/10 md:scale-105 md:shadow-2xl shadow-primary/20"
                  : "border-border hover:border-primary/50 bg-card/50"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                    RECOMMENDED
                  </div>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 space-y-8">
                {/* Pricing */}
                <div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <div className="text-sm text-primary font-medium">{plan.images} image detections per day</div>
                </div>

                {/* CTA Button */}
                <Link href="/signup" className="block w-full">
                  <Button className="w-full" variant={plan.highlighted ? "default" : "outline"} size="lg">
                    {plan.cta}
                  </Button>
                </Link>

                {/* Features */}
                <div className="space-y-4 border-t border-border pt-8">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground/30 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${feature.included ? "text-foreground" : "text-muted-foreground/50"}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-24">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "Can I upgrade or downgrade my plan?",
                a: "Yes, you can change your plan anytime. Changes take effect immediately with prorated billing adjustments.",
              },
              {
                q: "Is there a free trial?",
                a: "All plans include a 14-day free trial with full feature access. No credit card required to start.",
              },
              {
                q: "What happens if I exceed my daily image limit?",
                a: "You can purchase additional image credits or upgrade to a higher tier plan. You'll be notified before hitting your limit.",
              },
              {
                q: "Do you offer refunds?",
                a: "We offer a 30-day money-back guarantee for annual subscriptions and 7 days for monthly plans.",
              },
              {
                q: "Can I customize a plan for my organization?",
                a: "Yes, our Enterprise plan can be customized. Contact our sales team for tailored solutions.",
              },
              {
                q: "Is there customer support?",
                a: "Professional and Enterprise plans include priority support. Starter plan includes email support.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="border border-primary/20 bg-card/50 backdrop-blur-sm p-6 rounded-lg hover:bg-card/70 transition-all"
              >
                <h3 className="font-bold mb-2 text-lg">{faq.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="max-w-2xl mx-auto mt-20 text-center">
          <h3 className="text-2xl font-bold mb-4">Not sure which plan is right for you?</h3>
          <p className="text-muted-foreground mb-6">
            Talk to our team to find the perfect plan for your organization's needs.
          </p>
          <Link href="mailto:sales@cardetect.com">
            <Button variant="outline" size="lg">
              Contact Sales Team
            </Button>
          </Link>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
