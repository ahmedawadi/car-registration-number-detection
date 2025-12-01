"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { authService } from "@/lib/auth"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Gauge, TrendingUp } from "lucide-react"
import { LandingHeader } from "@/components/landing/header"
import { LandingFooter } from "@/components/landing/footer"

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // If user is authenticated, redirect to dashboard
    if (authService.isAuthenticated()) {
      router.push("/dashboard")
    } else {
      setIsLoading(false)
    }
  }, [router])

  if (isLoading) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-block mb-8">
            <div className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
              <p className="text-sm text-primary flex items-center gap-2">
                <Zap size={16} />
                AI-Powered Vehicle Detection
              </p>
            </div>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            Detect Vehicle
            <br />
            <span className="gradient-text">Registration Numbers</span>
            <br />
            Instantly
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Upload any road image and instantly extract registration numbers from multiple vehicles using advanced AI.
            Perfect for parking management, law enforcement, and traffic control agencies worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup">
              <Button size="lg" className="gap-2 px-8">
                Get Started Free
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="px-8 bg-transparent">
                View Pricing Plans
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-border/50">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-bold text-primary">99.2%</p>
              <p className="text-sm text-muted-foreground">Accuracy Rate</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-bold text-primary">&lt;500ms</p>
              <p className="text-sm text-muted-foreground">Detection Time</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-bold text-primary">10K+</p>
              <p className="text-sm text-muted-foreground">Daily Detections</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-bold text-primary">25+</p>
              <p className="text-sm text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose CarDetect?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Industry-leading accuracy, blazing fast processing, and enterprise-grade security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Process images in under 500ms with our optimized AI engine for real-time detection",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Enterprise-grade security with end-to-end encryption and full data privacy compliance",
              },
              {
                icon: Gauge,
                title: "99.2% Accuracy",
                description: "Industry-leading accuracy with multi-format plate detection and edge case handling",
              },
              {
                icon: TrendingUp,
                title: "Analytics Dashboard",
                description: "Track detection history, generate reports, and monitor detection trends in real-time",
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={i}
                  className="border border-primary/20 bg-card/50 backdrop-blur-sm p-8 rounded-xl hover:border-primary/40 transition-all hover:bg-card/80"
                >
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <p className="text-lg text-muted-foreground">Used by law enforcement and parking agencies worldwide</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Users", value: "5,000+" },
              { label: "Daily Detections", value: "100K+" },
              { label: "Uptime", value: "99.9%" },
              { label: "Supported Regions", value: "25+" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-lg p-12 rounded-2xl text-center shadow-xl shadow-primary/10">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of organizations detecting vehicle registrations with unmatched accuracy and speed
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="gap-2 px-8">
                Start Free Trial
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="px-8 bg-transparent">
                See Pricing
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-6">No credit card required. 14-day free trial.</p>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
