"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, ExternalLink } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float" />
      <div
        className="absolute bottom-32 right-16 w-16 h-16 bg-accent/10 rounded-full animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/4 w-12 h-12 bg-primary/5 rounded-full animate-float"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main heading with shadow animation */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 animate-glow">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Abidur Chowdhury
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium mb-2">Industrial Designer</p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              I'm an Industrial Designer who loves to develop innovative products and joyful experiences. Born and
              raised in London, now based in San Francisco. I love solving problems and creating innovative products
              people can't bear to be without.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="group" onClick={scrollToProjects}>
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="group bg-transparent" asChild>
              <a href="mailto:hello@abidurchowdhury.com">
                <Mail className="mr-2 h-4 w-4" />
                Let's Collaborate
                <ExternalLink className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Products Designed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent mb-1">8+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">2025</div>
              <div className="text-sm text-muted-foreground">iPhone Air Designer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
