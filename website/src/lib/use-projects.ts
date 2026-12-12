import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { FALLBACK_PROJECTS } from '../data/site'
import type { Project } from '../lib/types'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    api<{ projects: Project[] }>('/projects')
      .then((data) => {
        if (alive && Array.isArray(data.projects)) setProjects(data.projects)
      })
      .catch(() => {
        /* fallback list keeps the page complete */
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  return { projects, loading }
}
