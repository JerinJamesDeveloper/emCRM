import { firebaseGet } from '../../../../core/network/firebaseHttpClient'
import type { TaskItem } from '../../domain/entities/TaskItem'
import { mapTasks } from '../models/TaskItemModel'

export class TasksRemoteDataSource {
  async getTasks(): Promise<TaskItem[]> {
    const response = await firebaseGet<Record<string, Partial<TaskItem>>>('tasks')
    return mapTasks(response)
  }
}

