import type { TaskItem } from '../entities/TaskItem'

export interface TasksRepository {
  getTasks(): Promise<TaskItem[]>
}

