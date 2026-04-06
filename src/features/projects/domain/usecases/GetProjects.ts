import type { ProjectDelivery } from '../entities/ProjectDelivery'
import type { ProjectsRepository } from '../repositories/ProjectsRepository'

export class GetProjects {
  private readonly repository: ProjectsRepository

  constructor(repository: ProjectsRepository) {
    this.repository = repository
  }

  execute(): Promise<ProjectDelivery[]> {
    return this.repository.getProjects()
  }
}
