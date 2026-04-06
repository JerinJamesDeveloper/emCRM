import type { TaskItem } from '../entities/TaskItem'
import type { TasksRepository } from '../repositories/TasksRepository'

export class GetTasks {
  private readonly repository: TasksRepository

  constructor(repository: TasksRepository) {
    this.repository = repository
  }

  execute(): Promise<TaskItem[]> {
    return this.repository.getTasks()
  }
}
