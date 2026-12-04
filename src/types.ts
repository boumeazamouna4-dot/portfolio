export type ProjectStatus = 'Concept' | 'Prototype' | 'En cours' | 'Terminé'

export interface Project {
  id: string
  title: string
  category: string
  status: ProjectStatus
  summary: string
  description: string
  features: string[]
  technologies: string[]
  role: string
  problem: string
  choices: string
  difficulties: string
  solution: string
  imageClass: string
  demoUrl?: string
  sourceUrl?: string
  screenshots: string[]
}

export interface SkillCategory {
  title: string
  items: string[]
  learning?: boolean
}

export interface TimelineItem {
  title: string
  organization: string
  period: string
  description: string
  result?: string
}
