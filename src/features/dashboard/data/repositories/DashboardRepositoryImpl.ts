import type { DashboardSummary } from '../../domain/entities/DashboardSummary'
import type { DashboardRepository } from '../../domain/repositories/DashboardRepository'
import { DashboardRemoteDataSource } from '../datasources/DashboardRemoteDataSource'

export class DashboardRepositoryImpl implements DashboardRepository {
  private readonly remoteDataSource: DashboardRemoteDataSource

  constructor(remoteDataSource: DashboardRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getSummary(): Promise<DashboardSummary> {
    return this.remoteDataSource.getSummary()
  }
}
