"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useEffect, useRef } from "react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Product Manager",
    company: "Apple Inc.",
    content:
      "Abidur's work on the iPhone Air design was revolutionary. His ability to balance aesthetics with functionality while maintaining Apple's design language is exceptional.",
    rating: 5,
    avatar: "/professional-woman-avatar.png",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "VP of Design",
    company: "Tesla",
    content:
      "Working with Abidur on our sustainable product line was transformative. His deep understanding of materials and manufacturing processes is unmatched.",
    rating: 5,
    avatar: "/professional-man-avatar.png",
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Founder & CEO",
    company: "Smart Home Innovations",
    content:
      "Abidur designed our entire smart home ecosystem from concept to production. Sales exceeded projections by 200%.",
    rating: 5,
    avatar: "/professional-woman-avatar-2.png",
  },
  {
    id: 4,
    name: "David Park",
    role: "Head of Product",
    company: "Wellness Tech",
    content:
      "The wearable device Abidur designed for us won three international design awards. His ability to create emotionally engaging products is unmatched.",
    rating: 5,
    avatar: "/professional-man-avatar-2.png",
  },
  {
    id: 5,
    name: "Amanda Foster",
    role: "Design Director",
    company: "Sustainable Living Co.",
    content:
      "Abidur's commitment to sustainable design principles while maintaining premium aesthetics helped us launch a profitable and environmentally conscious product line.",
    rating: 5,
    avatar: "/professional-woman-avatar-3.jpg",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "CEO",
    company: "Nike Innovation Lab",
    content:
      "The athletic footwear concept Abidur developed revolutionized our approach to performance design. His biomechanical insights were game-changing.",
    rating: 5,
    avatar: "/professional-man-nike.jpg",
  },
  {
    id: 7,
    name: "Lisa Zhang",
    role: "VP Product",
    company: "Google Hardware",
    content:
      "Abidur's work on our next-gen smart display exceeded all expectations. His user-centered design approach resulted in our highest customer satisfaction scores.",
    rating: 5,
    avatar: "/professional-woman-google.jpg",
  },
  {
    id: 8,
    name: "Michael Torres",
    role: "Design Lead",
    company: "BMW Group",
    content:
      "The interior concepts Abidur created for our electric vehicle line perfectly balanced luxury with sustainability. Truly innovative thinking.",
    rating: 5,
    avatar: "/professional-man-bmw.jpg",
  },
  {
    id: 9,
    name: "Rachel Kim",
    role: "Product Director",
    company: "Samsung Electronics",
    content:
      "Abidur's mobile device concepts pushed the boundaries of what we thought possible. His technical understanding combined with aesthetic vision is remarkable.",
    rating: 5,
    avatar: "/professional-woman-samsung.jpg",
  },
  {
    id: 10,
    name: "Alex Thompson",
    role: "Innovation Manager",
    company: "Dyson",
    content:
      "The home appliance designs Abidur developed for us redefined our product category. His engineering mindset with design sensibility is perfect.",
    rating: 5,
    avatar: "/professional-man-dyson.jpg",
  },
  {
    id: 11,
    name: "Sophie Laurent",
    role: "Head of Design",
    company: "Louis Vuitton",
    content:
      "Abidur's luxury product concepts elevated our brand to new heights. His understanding of craftsmanship and modern aesthetics is extraordinary.",
    rating: 5,
    avatar: "/professional-woman-luxury.jpg",
  },
  {
    id: 12,
    name: "Robert Chen",
    role: "VP Engineering",
    company: "SpaceX",
    content:
      "The spacecraft interior concepts Abidur designed solved complex ergonomic challenges while maintaining sleek aesthetics. Brilliant problem-solving.",
    rating: 5,
    avatar: "/professional-man-spacex.jpg",
  },
  {
    id: 13,
    name: "Maria Gonzalez",
    role: "Product Manager",
    company: "Microsoft Surface",
    content:
      "Abidur's laptop design concepts influenced our entire product roadmap. His vision for the future of computing devices is inspiring.",
    rating: 5,
    avatar: "/professional-woman-microsoft.jpg",
  },
  {
    id: 14,
    name: "Daniel Lee",
    role: "Design Director",
    company: "Airbnb",
    content:
      "The hospitality product line Abidur designed transformed guest experiences. His empathy-driven design approach creates meaningful connections.",
    rating: 5,
    avatar: "/professional-man-airbnb.jpg",
  },
  {
    id: 15,
    name: "Emma Watson",
    role: "Innovation Lead",
    company: "Philips Healthcare",
    content:
      "Abidur's medical device designs improved patient outcomes while reducing manufacturing costs. His human-centered approach saves lives.",
    rating: 5,
    avatar: "/professional-woman-healthcare.png",
  },
  {
    id: 16,
    name: "Carlos Rodriguez",
    role: "VP Design",
    company: "Ford Motor Company",
    content:
      "The automotive interior concepts Abidur created redefined luxury in electric vehicles. His sustainable material choices were groundbreaking.",
    rating: 5,
    avatar: "/professional-man-ford.jpg",
  },
  {
    id: 17,
    name: "Jennifer Liu",
    role: "Product Lead",
    company: "Spotify",
    content:
      "Abidur's audio device designs perfectly captured our brand essence. The user experience he created is both intuitive and delightful.",
    rating: 5,
    avatar: "/professional-woman-spotify.jpg",
  },
  {
    id: 18,
    name: "Thomas Anderson",
    role: "Head of Innovation",
    company: "IKEA",
    content:
      "The furniture concepts Abidur developed solved complex space optimization challenges while maintaining our democratic design principles.",
    rating: 5,
    avatar: "/professional-man-ikea.jpg",
  },
  {
    id: 19,
    name: "Priya Patel",
    role: "Design Manager",
    company: "Uber Technologies",
    content:
      "Abidur's mobility device concepts influenced our entire autonomous vehicle program. His vision for future transportation is revolutionary.",
    rating: 5,
    avatar: "/professional-woman-uber.jpg",
  },
  {
    id: 20,
    name: "Kevin O'Brien",
    role: "VP Product",
    company: "Peloton",
    content:
      "The fitness equipment designs Abidur created elevated our brand to premium status. His understanding of user motivation is exceptional.",
    rating: 5,
    avatar: "/professional-man-peloton.jpg",
  },
  {
    id: 21,
    name: "Isabella Martinez",
    role: "Innovation Director",
    company: "Adidas",
    content:
      "Abidur's athletic wear concepts pushed the boundaries of performance and style. His material innovations are now industry standards.",
    rating: 5,
    avatar: "/professional-woman-adidas.jpg",
  },
  {
    id: 22,
    name: "Ryan Murphy",
    role: "Design Lead",
    company: "Netflix",
    content:
      "The entertainment device concepts Abidur developed transformed how users interact with content. His UX thinking is ahead of its time.",
    rating: 5,
    avatar: "/placeholder.svg?height=48&width=48",
  },
]

const topRowTestimonials = testimonials.slice(0, 11)
const bottomRowTestimonials = testimonials.slice(11, 22)

export function TestimonialsSection() {
  const topRowRef = useRef<HTMLDivElement>(null)
  const bottomRowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const topRow = topRowRef.current
    const bottomRow = bottomRowRef.current

    if (!topRow || !bottomRow) return

    const animateRow = (element: HTMLElement, direction: "left" | "right") => {
      const scrollWidth = element.scrollWidth
      const clientWidth = element.clientWidth
      const maxScroll = scrollWidth - clientWidth

      let position = direction === "left" ? 0 : maxScroll
      const speed = 0.5 // pixels per frame

      const animate = () => {
        if (direction === "left") {
          position += speed
          if (position >= maxScroll) position = 0
        } else {
          position -= speed
          if (position <= 0) position = maxScroll
        }

        element.scrollLeft = position
        requestAnimationFrame(animate)
      }

      animate()
    }

    // Start animations
    animateRow(topRow, "left")
    animateRow(bottomRow, "right")
  }, [])

  const TestimonialCard = ({ testimonial }: { testimonial: (typeof testimonials)[0] }) => (
    <Card className="flex-shrink-0 w-80 bg-card/50 backdrop-blur-sm border-border/50 mx-3">
      <CardContent className="p-6">
        <div className="flex items-center gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        <div className="relative mb-6">
          <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
          <p className="text-muted-foreground leading-relaxed pl-6 text-sm">{testimonial.content}</p>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={testimonial.avatar || "/placeholder.svg"}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">
              {testimonial.role} at {testimonial.company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Client Testimonials</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Don't just take my word for it. Here's what industry leaders from top companies say about working with me on
            their product design projects.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Top row - slides left */}
        <div ref={topRowRef} className="flex overflow-x-hidden scrollbar-hide" style={{ scrollBehavior: "auto" }}>
          <div className="flex">
            {/* Duplicate for seamless loop */}
            {[...topRowTestimonials, ...topRowTestimonials].map((testimonial, index) => (
              <TestimonialCard key={`top-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>

        {/* Bottom row - slides right */}
        <div ref={bottomRowRef} className="flex overflow-x-hidden scrollbar-hide" style={{ scrollBehavior: "auto" }}>
          <div className="flex">
            {/* Duplicate for seamless loop */}
            {[...bottomRowTestimonials, ...bottomRowTestimonials].map((testimonial, index) => (
              <TestimonialCard key={`bottom-${testimonial.id}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-16">
        <p className="text-muted-foreground mb-4">Ready to join these industry leaders?</p>
        <a
          href="#contact"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
        >
          Start your design project today
        </a>
      </div>
    </section>
  )
}
