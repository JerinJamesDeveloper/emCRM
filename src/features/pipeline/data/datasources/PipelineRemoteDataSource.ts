import { firebaseGet, firebasePut } from '../../../../core/network/firebaseHttpClient'
import type { Deal, DealStage } from '../../domain/entities/Deal'
import { mapDeals } from '../models/DealModel'

export class PipelineRemoteDataSource {
  async getDeals(): Promise<Deal[]> {
    const response = await firebaseGet<Record<string, Partial<Deal>>>('deals')
    return mapDeals(response)
  }

  async updateDealStage(dealId: string, stage: DealStage): Promise<void> {
    const deal = await firebaseGet<Deal>(`deals/${dealId}`)
    if (!deal) {
      return
    }
    await firebasePut(`deals/${dealId}`, { ...deal, stage })
  }
}

