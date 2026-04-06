import type { Deal, DealStage } from '../entities/Deal'

export interface PipelineRepository {
  getDeals(): Promise<Deal[]>
  updateDealStage(dealId: string, stage: DealStage): Promise<void>
}

