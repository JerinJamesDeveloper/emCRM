import type { DealStage } from '../entities/Deal'
import type { PipelineRepository } from '../repositories/PipelineRepository'

export class UpdateDealStage {
  private readonly repository: PipelineRepository

  constructor(repository: PipelineRepository) {
    this.repository = repository
  }

  execute(dealId: string, stage: DealStage): Promise<void> {
    return this.repository.updateDealStage(dealId, stage)
  }
}
