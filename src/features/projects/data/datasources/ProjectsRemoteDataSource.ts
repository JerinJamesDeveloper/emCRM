import { firebaseGet } from '../../../../core/network/firebaseHttpClient'
import type { ProjectDelivery } from '../../domain/entities/ProjectDelivery'
import { mapProjects } from '../models/ProjectDeliveryModel'

export class ProjectsRemoteDataSource {
  async getProjects(): Promise<ProjectDelivery[]> {
    const response = await firebaseGet<Record<string, Partial<ProjectDelivery>>>(
      'projects',
    )
    return mapProjects(response)
  }
}

