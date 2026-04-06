import { useEffect, useMemo, useState } from 'react'
import { FollowUpsRemoteDataSource } from '../../data/datasources/FollowUpsRemoteDataSource'
import { FollowUpRepositoryImpl } from '../../data/repositories/FollowUpRepositoryImpl'
import type { FollowUp } from '../../domain/entities/FollowUp'
import { GetFollowUps } from '../../domain/usecases/GetFollowUps'

interface FollowUpsState {
  all: FollowUp[]
  loading: boolean
  markDone: (followUpId: string) => void
  reschedule: (followUpId: string) => void
}

export const useFollowUpsState = (): FollowUpsState => {
  const useCase = useMemo(() => {
    const dataSource = new FollowUpsRemoteDataSource()
    const repository = new FollowUpRepositoryImpl(dataSource)
    return new GetFollowUps(repository)
  }, [])

  const [all, setAll] = useState<FollowUp[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      const value = await useCase.execute()
      if (!isMounted) {
        return
      }
      setAll(value)
      setLoading(false)
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [useCase])

  const markDone = (followUpId: string) => {
    setAll((current) => current.filter((item) => item.id !== followUpId))
  }

  const reschedule = (followUpId: string) => {
    setAll((current) =>
      current.map((item) => {
        if (item.id !== followUpId) {
          return item
        }
        const nextDate = new Date(item.dueDate)
        if (!Number.isNaN(nextDate.getTime())) {
          nextDate.setDate(nextDate.getDate() + 2)
        }
        return {
          ...item,
          status: 'upcoming',
          dueDate: Number.isNaN(nextDate.getTime())
            ? item.dueDate
            : nextDate.toISOString().slice(0, 10),
        }
      }),
    )
  }

  return { all, loading, markDone, reschedule }
}
