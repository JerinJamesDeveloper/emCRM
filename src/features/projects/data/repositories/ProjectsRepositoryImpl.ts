import type { ProjectDelivery } from '../../domain/entities/ProjectDelivery'
import type { ProjectsRepository } from '../../domain/repositories/ProjectsRepository'
import { ProjectsRemoteDataSource } from '../datasources/ProjectsRemoteDataSource'

const mockProjects: ProjectDelivery[] = [
  {
    id: 'proj-1',
    companyName: 'Banyan Foods',
    title: 'Customer Portal',
    status: 'in_progress',
    deadline: '2026-04-20',
    completion: 65,
  },
  {
    id: 'proj-2',
    companyName: 'Nova Fit Studios',
    title: 'Reporting Automation',
    status: 'not_started',
    deadline: '2026-04-30',
    completion: 10,
  },
  {
    id: 'proj-3',
    companyName: 'Aster Retail Group',
    title: 'Billing API Integration',
    status: 'completed',
    deadline: '2026-03-30',
    completion: 100,
  },
]

export class ProjectsRepositoryImpl implements ProjectsRepository {
  private readonly remoteDataSource: ProjectsRemoteDataSource

  constructor(remoteDataSource: ProjectsRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getProjects(): Promise<ProjectDelivery[]> {
    const projects = await this.remoteDataSource.getProjects()
    return projects.length > 0 ? projects : mockProjects
  }
}
