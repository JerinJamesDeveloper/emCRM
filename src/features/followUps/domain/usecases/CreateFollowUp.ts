import type { CreateFollowUpInput, FollowUp } from '../entities/FollowUp'
import type { FollowUpRepository } from '../repositories/FollowUpRepository'

export class CreateFollowUp {
  private readonly repository: FollowUpRepository

  constructor(repository: FollowUpRepository) {
    this.repository = repository
  }

  execute(input: CreateFollowUpInput): Promise<FollowUp> {
    return this.repository.createFollowUp(input)
  }
}

