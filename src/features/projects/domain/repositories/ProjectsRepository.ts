import type { ProjectDelivery } from '../entities/ProjectDelivery'

export interface ProjectsRepository {
  getProjects(): Promise<ProjectDelivery[]>
}

