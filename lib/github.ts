export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  pushed_at: string
  archived: boolean
  fork: boolean
}

export interface ProjectData {
  id: number
  name: string
  description: string
  techStack: string[]
  stars: number
  forks: number
  liveDemo?: string
  githubUrl: string
  language: string | null
  lastUpdated: string
  status: "completed" | "wip" | "archived"
}

export async function fetchGitHubRepos(username = "mehedipathan"): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Mehedi-Portfolio-App",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const repos: GitHubRepo[] = await response.json()

    // Filter out forks and archived repos, focus on original projects
    return repos.filter((repo) => !repo.fork && !repo.archived)
  } catch (error) {
    console.error("Error fetching GitHub repos:", error)
    return []
  }
}

export function transformRepoToProject(repo: GitHubRepo): ProjectData {
  // Determine project status based on recent activity
  const lastUpdate = new Date(repo.pushed_at)
  const monthsAgo = (Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24 * 30)

  let status: "completed" | "wip" | "archived" = "completed"
  if (monthsAgo < 1) {
    status = "wip"
  } else if (monthsAgo > 12) {
    status = "archived"
  }

  return {
    id: repo.id,
    name: repo.name.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    description: repo.description || "No description available",
    techStack: repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    liveDemo: repo.homepage || undefined,
    githubUrl: repo.html_url,
    language: repo.language,
    lastUpdated: repo.updated_at,
    status,
  }
}

export async function getProjects(): Promise<ProjectData[]> {
  const repos = await fetchGitHubRepos()
  return repos.map(transformRepoToProject).sort((a, b) => b.stars - a.stars)
}
