"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, Linkedin, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Track active section
      const sections = ["hero", "about", "projects", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })

      if (current) {
        setActiveSection(current)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Check initial state

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false) // Close mobile menu
    }
  }

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-2 text-sm text-muted-foreground">
            <span>Available for design consultations</span>
            <span className="mx-2">•</span>
            <a href="mailto:hello@abidurchowdhury.com" className="text-accent hover:text-accent/80 transition-colors">
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background/80 backdrop-blur-md border-b border-border",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={() => scrollToSection("hero")}
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <Image src="/ac-logo.webp" alt="AC Logo" width={48} height={36} className="w-12 h-8" />
              </button>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => scrollToSection("about")}
                  className={cn(
                    "transition-colors relative",
                    activeSection === "about" ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  About
                  {activeSection === "about" && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className={cn(
                    "transition-colors relative",
                    activeSection === "projects" ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  Projects
                  {activeSection === "projects" && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className={cn(
                    "transition-colors relative",
                    activeSection === "contact" ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  Contact
                  {activeSection === "contact" && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <a
                  href="mailto:hello@abidurchowdhury.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/abidurchowdhury"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <ThemeToggle />
              </div>
              <Button asChild>
                <a href="mailto:hello@abidurchowdhury.com">Let's Design Together</a>
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              <ThemeToggle />
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t border-border">
              <button
                onClick={() => scrollToSection("about")}
                className={cn(
                  "block w-full text-left px-3 py-2 transition-colors",
                  activeSection === "about"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className={cn(
                  "block w-full text-left px-3 py-2 transition-colors",
                  activeSection === "projects"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={cn(
                  "block w-full text-left px-3 py-2 transition-colors",
                  activeSection === "contact"
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Contact
              </button>
              <div className="px-3 py-2 flex items-center space-x-4">
                <a
                  href="mailto:hello@abidurchowdhury.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://linkedin.com/in/abidurchowdhury"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <Button asChild size="sm" className="ml-auto">
                  <a href="mailto:hello@abidurchowdhury.com">Let's Design Together</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
