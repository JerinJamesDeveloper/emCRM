import { useEffect, useMemo, useState } from 'react'
import { DashboardRemoteDataSource } from '../../data/datasources/DashboardRemoteDataSource'
import { DashboardRepositoryImpl } from '../../data/repositories/DashboardRepositoryImpl'
import type { DashboardSummary } from '../../domain/entities/DashboardSummary'
import { GetDashboardSummary } from '../../domain/usecases/GetDashboardSummary'

interface DashboardState {
  summary: DashboardSummary | null
  loading: boolean
  error: string | null
}

export const useDashboardState = (): DashboardState => {
  const useCase = useMemo(() => {
    const dataSource = new DashboardRemoteDataSource()
    const repository = new DashboardRepositoryImpl(dataSource)
    return new GetDashboardSummary(repository)
  }, [])

  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        const value = await useCase.execute()
        if (!isMounted) {
          return
        }
        setSummary(value)
      } catch {
        if (!isMounted) {
          return
        }
        setError('Could not load dashboard data.')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [useCase])

  return { summary, loading, error }
}

