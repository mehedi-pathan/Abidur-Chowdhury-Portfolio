import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skillCategories = [
  {
    title: "Design Software",
    skills: ["SolidWorks", "Fusion 360", "Rhino", "KeyShot", "Adobe Creative Suite", "Figma"],
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    title: "Prototyping",
    skills: ["3D Printing", "CNC Machining", "Laser Cutting", "Arduino", "Raspberry Pi", "Electronics"],
    color: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  {
    title: "Materials & Manufacturing",
    skills: [
      "Injection Molding",
      "Metal Fabrication",
      "Sustainable Materials",
      "Surface Finishing",
      "Quality Control",
      "Cost Analysis",
    ],
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    title: "Research & Strategy",
    skills: ["User Research", "Market Analysis", "Design Thinking", "Trend Forecasting"],
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A comprehensive toolkit for creating innovative products from initial concept through manufacturing and
            market launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <Card
              key={category.title}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className={category.color}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
