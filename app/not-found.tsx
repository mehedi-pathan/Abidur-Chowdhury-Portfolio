import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Search, Mail } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Animated 404 */}
        <div className="mb-8">
          <div className="text-8xl md:text-9xl font-bold text-primary/20 mb-4 animate-pulse">404</div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl animate-pulse" />
            <h1 className="relative text-3xl md:text-4xl font-bold text-balance mb-4">Oops! Page Not Found</h1>
          </div>
        </div>

        {/* Description */}
        <div className="mb-12">
          <p className="text-lg text-muted-foreground mb-4 text-pretty leading-relaxed">
            The page you're looking for seems to have wandered off into the digital void. Don't worry though - even the
            best developers encounter 404s!
          </p>
          <p className="text-muted-foreground">Let's get you back on track with some helpful options below.</p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Home className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold">Go Home</h3>
                  <p className="text-sm text-muted-foreground">Return to the homepage</p>
                </div>
              </div>
              <Button asChild className="w-full">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Take Me Home
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold">Browse Projects</h3>
                  <p className="text-sm text-muted-foreground">Check out my work</p>
                </div>
              </div>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/#projects">
                  <Search className="mr-2 h-4 w-4" />
                  View Projects
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="ghost" asChild>
            <Link href="/#about">About Me</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/#contact">
              <Mail className="mr-2 h-4 w-4" />
              Contact
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <a href="https://github.com/mehedipathan" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>

        {/* Fun fact */}
        <div className="mt-12 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Fun fact:</strong> The HTTP 404 error was named after room 404 at CERN, where the World Wide Web was
            invented. Though this story is actually a myth!
          </p>
        </div>
      </div>
    </div>
  )
}
