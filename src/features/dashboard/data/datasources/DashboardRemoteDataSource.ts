import { firebaseGet } from '../../../../core/network/firebaseHttpClient'
import type { DashboardSummary } from '../../domain/entities/DashboardSummary'
import { mapDashboardSummary } from '../models/DashboardSummaryModel'

export class DashboardRemoteDataSource {
  async getSummary(): Promise<DashboardSummary> {
    const response = await firebaseGet<DashboardSummary>('dashboardSummary')
    return mapDashboardSummary(response)
  }
}
