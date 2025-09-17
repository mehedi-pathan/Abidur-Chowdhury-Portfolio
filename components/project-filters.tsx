"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X } from "lucide-react"
import type { ProjectData } from "@/lib/github"

interface ProjectFiltersProps {
  projects: ProjectData[]
  onFilterChange: (filteredProjects: ProjectData[]) => void
}

export function ProjectFilters({ projects, onFilterChange }: ProjectFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [selectedStatus, setSelectedStatus] = useState<string[]>([])

  // Get unique topics and statuses from projects
  const allTech = Array.from(new Set(projects.flatMap((p) => p.topics))).sort()
  const allStatuses = Array.from(new Set(projects.map((p) => p.status)))

  // Filter projects based on current filters
  const filterProjects = () => {
    let filtered = projects

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower) ||
          project.topics.some((topic) => topic.toLowerCase().includes(searchLower)) ||
          project.language?.toLowerCase().includes(searchLower),
      )
    }

    // Tech/Topics filter
    if (selectedTech.length > 0) {
      filtered = filtered.filter((project) => selectedTech.some((tech) => project.topics.includes(tech)))
    }

    // Status filter
    if (selectedStatus.length > 0) {
      filtered = filtered.filter((project) => selectedStatus.includes(project.status))
    }

    onFilterChange(filtered)
  }

  // Apply filters whenever dependencies change
  React.useEffect(() => {
    filterProjects()
  }, [searchTerm, selectedTech, selectedStatus])

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) => (prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]))
  }

  const toggleStatus = (status: string) => {
    setSelectedStatus((prev) => (prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]))
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedTech([])
    setSelectedStatus([])
  }

  const hasActiveFilters = searchTerm || selectedTech.length > 0 || selectedStatus.length > 0

  return (
    <div className="space-y-6 mb-8">
      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Tech Stack Filters */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Technologies</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {allTech.slice(0, 12).map((tech) => (
              <Badge
                key={tech}
                variant={selectedTech.includes(tech) ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/20 transition-colors"
                onClick={() => toggleTech(tech)}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium">Status</span>
          </div>
          <div className="flex gap-2">
            {allStatuses.map((status) => (
              <Badge
                key={status}
                variant={selectedStatus.includes(status) ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary/20 transition-colors capitalize"
                onClick={() => toggleStatus(status)}
              >
                {status === "wip" ? "In Progress" : status}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="flex justify-center">
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            <X className="h-3 w-3 mr-1" />
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  )
}
