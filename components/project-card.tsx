"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Star, GitFork } from "lucide-react"

interface DesignProject {
  id: number
  name: string
  description: string
  html_url: string
  homepage?: string
  topics: string[]
  language: string
  stargazers_count: number
  forks_count: number
  created_at: string
  updated_at: string
  status: "completed" | "in-progress" | "concept"
}

interface ProjectCardProps {
  project: DesignProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    completed: "bg-green-500/10 text-green-500 border-green-500/20",
    "in-progress": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    concept: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  }

  const statusLabels = {
    completed: "Completed",
    "in-progress": "In Progress",
    concept: "Concept",
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-balance group-hover:text-primary transition-colors">
              {project.name}
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground mt-1 text-pretty leading-relaxed">
              {project.description}
            </CardDescription>
          </div>
          <Badge variant="outline" className={statusColors[project.status]}>
            {statusLabels[project.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {project.topics && project.topics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {project.topics.slice(0, 4).map((topic) => (
              <Badge key={topic} variant="secondary" className="text-xs">
                {topic}
              </Badge>
            ))}
            {project.topics.length > 4 && (
              <Badge variant="secondary" className="text-xs">
                +{project.topics.length - 4}
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            <span>{project.stargazers_count || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitFork className="h-3 w-3" />
            <span>{project.forks_count || 0}</span>
          </div>
          {project.language && (
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>{project.language}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          {project.homepage && (
            <Button size="sm" asChild className="flex-1">
              <a href={project.homepage} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                View Project
              </a>
            </Button>
          )}
          {project.html_url && (
            <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
              <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                Learn More
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
