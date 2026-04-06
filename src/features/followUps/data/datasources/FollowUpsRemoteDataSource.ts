import { firebaseGet, firebasePost } from '../../../../core/network/firebaseHttpClient'
import type { CreateFollowUpInput, FollowUp } from '../../domain/entities/FollowUp'
import { mapFollowUps } from '../models/FollowUpModel'

export class FollowUpsRemoteDataSource {
  async getFollowUps(): Promise<FollowUp[]> {
    const response = await firebaseGet<Record<string, Partial<FollowUp>>>('followUps')
    return mapFollowUps(response)
  }

  async createFollowUp(input: CreateFollowUpInput): Promise<string | null> {
    const response = await firebasePost<CreateFollowUpInput, { name: string }>(
      'followUps',
      input,
    )
    return response?.name ?? null
  }
}
