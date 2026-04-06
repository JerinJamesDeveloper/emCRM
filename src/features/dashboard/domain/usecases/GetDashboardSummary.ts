import type { DashboardSummary } from '../entities/DashboardSummary'
import type { DashboardRepository } from '../repositories/DashboardRepository'

export class GetDashboardSummary {
  private readonly repository: DashboardRepository

  constructor(repository: DashboardRepository) {
    this.repository = repository
  }

  execute(): Promise<DashboardSummary> {
    return this.repository.getSummary()
  }
}
