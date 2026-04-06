import type { FollowUp } from '../entities/FollowUp'
import type { FollowUpRepository } from '../repositories/FollowUpRepository'

export class GetFollowUps {
  private readonly repository: FollowUpRepository

  constructor(repository: FollowUpRepository) {
    this.repository = repository
  }

  execute(): Promise<FollowUp[]> {
    return this.repository.getFollowUps()
  }
}
