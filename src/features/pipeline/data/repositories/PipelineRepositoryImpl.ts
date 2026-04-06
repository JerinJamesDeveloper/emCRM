import type { Deal, DealStage } from '../../domain/entities/Deal'
import type { PipelineRepository } from '../../domain/repositories/PipelineRepository'
import { PipelineRemoteDataSource } from '../datasources/PipelineRemoteDataSource'

const mockDeals: Deal[] = [
  {
    id: 'deal-1',
    companyName: 'Banyan Foods',
    amount: 12500,
    owner: 'Aman',
    stage: 'prospect',
  },
  {
    id: 'deal-2',
    companyName: 'Nova Fit Studios',
    amount: 8900,
    owner: 'Sara',
    stage: 'discussion',
  },
  {
    id: 'deal-3',
    companyName: 'Aster Retail Group',
    amount: 5400,
    owner: 'Aman',
    stage: 'closed',
  },
]

export class PipelineRepositoryImpl implements PipelineRepository {
  private readonly remoteDataSource: PipelineRemoteDataSource

  constructor(remoteDataSource: PipelineRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getDeals(): Promise<Deal[]> {
    const deals = await this.remoteDataSource.getDeals()
    return deals.length > 0 ? deals : mockDeals
  }

  async updateDealStage(dealId: string, stage: DealStage): Promise<void> {
    await this.remoteDataSource.updateDealStage(dealId, stage)
  }
}
