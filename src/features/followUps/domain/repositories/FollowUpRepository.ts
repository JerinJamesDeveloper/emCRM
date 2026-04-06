import type { CreateFollowUpInput, FollowUp } from '../entities/FollowUp'

export interface FollowUpRepository {
  getFollowUps(): Promise<FollowUp[]>
  createFollowUp(input: CreateFollowUpInput): Promise<FollowUp>
}
