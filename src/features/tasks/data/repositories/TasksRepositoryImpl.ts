import type { TaskItem } from '../../domain/entities/TaskItem'
import type { TasksRepository } from '../../domain/repositories/TasksRepository'
import { TasksRemoteDataSource } from '../datasources/TasksRemoteDataSource'

const mockTasks: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Call Northline for proposal feedback',
    owner: 'Aman',
    dueDate: '2026-04-06',
    type: 'call',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Weekly sync with Nova Fit',
    owner: 'Sara',
    dueDate: '2026-04-06',
    type: 'meeting',
    completed: true,
  },
  {
    id: 'task-3',
    title: 'Deliver sprint progress report',
    owner: 'Aman',
    dueDate: '2026-04-07',
    type: 'delivery',
    completed: false,
  },
]

export class TasksRepositoryImpl implements TasksRepository {
  private readonly remoteDataSource: TasksRemoteDataSource

  constructor(remoteDataSource: TasksRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getTasks(): Promise<TaskItem[]> {
    const tasks = await this.remoteDataSource.getTasks()
    return tasks.length > 0 ? tasks : mockTasks
  }
}
