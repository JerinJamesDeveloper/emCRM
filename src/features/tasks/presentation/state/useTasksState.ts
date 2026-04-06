import { useEffect, useMemo, useState } from 'react'
import { TasksRemoteDataSource } from '../../data/datasources/TasksRemoteDataSource'
import { TasksRepositoryImpl } from '../../data/repositories/TasksRepositoryImpl'
import type { TaskItem } from '../../domain/entities/TaskItem'
import { GetTasks } from '../../domain/usecases/GetTasks'

interface TasksState {
  tasks: TaskItem[]
  loading: boolean
  toggleTask: (taskId: string) => void
}

export const useTasksState = (): TasksState => {
  const useCase = useMemo(() => {
    const dataSource = new TasksRemoteDataSource()
    const repository = new TasksRepositoryImpl(dataSource)
    return new GetTasks(repository)
  }, [])

  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      const value = await useCase.execute()
      if (!isMounted) {
        return
      }
      setTasks(value)
      setLoading(false)
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [useCase])

  const toggleTask = (taskId: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  return { tasks, loading, toggleTask }
}

