import { useEffect, useMemo, useState } from 'react'
import { ProjectsRemoteDataSource } from '../../data/datasources/ProjectsRemoteDataSource'
import { ProjectsRepositoryImpl } from '../../data/repositories/ProjectsRepositoryImpl'
import type { ProjectDelivery } from '../../domain/entities/ProjectDelivery'
import { GetProjects } from '../../domain/usecases/GetProjects'

interface ProjectsState {
  projects: ProjectDelivery[]
  loading: boolean
}

export const useProjectsState = (): ProjectsState => {
  const useCase = useMemo(() => {
    const dataSource = new ProjectsRemoteDataSource()
    const repository = new ProjectsRepositoryImpl(dataSource)
    return new GetProjects(repository)
  }, [])

  const [projects, setProjects] = useState<ProjectDelivery[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      const value = await useCase.execute()
      if (!isMounted) {
        return
      }
      setProjects(value)
      setLoading(false)
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [useCase])

  return { projects, loading }
}

