import type { Deal } from '../entities/Deal'
import type { PipelineRepository } from '../repositories/PipelineRepository'

export class GetDeals {
  private readonly repository: PipelineRepository

  constructor(repository: PipelineRepository) {
    this.repository = repository
  }

  execute(): Promise<Deal[]> {
    return this.repository.getDeals()
  }
}
