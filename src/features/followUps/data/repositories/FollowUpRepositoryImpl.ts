import type { CreateFollowUpInput, FollowUp } from '../../domain/entities/FollowUp'
import type { FollowUpRepository } from '../../domain/repositories/FollowUpRepository'
import { FollowUpsRemoteDataSource } from '../datasources/FollowUpsRemoteDataSource'

const mockFollowUps: FollowUp[] = [
  {
    id: 'fu-1',
    leadId: 'lead-1',
    companyName: 'Northline Logistics',
    owner: 'Aman',
    dueDate: '2026-04-06',
    status: 'today',
    lastNote: 'Share revised proposal.',
  },
  {
    id: 'fu-2',
    leadId: 'lead-3',
    companyName: 'PixelPress Media',
    owner: 'Sara',
    dueDate: '2026-04-07',
    status: 'upcoming',
    lastNote: 'Product demo call.',
  },
  {
    id: 'fu-3',
    leadId: 'lead-2',
    companyName: 'Aster Retail Group',
    owner: 'Aman',
    dueDate: '2026-04-05',
    status: 'missed',
    lastNote: 'Pending callback.',
  },
]

const cachedFollowUps: FollowUp[] = [...mockFollowUps]

export class FollowUpRepositoryImpl implements FollowUpRepository {
  private readonly remoteDataSource: FollowUpsRemoteDataSource

  constructor(remoteDataSource: FollowUpsRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getFollowUps(): Promise<FollowUp[]> {
    const followUps = await this.remoteDataSource.getFollowUps()
    return followUps.length > 0 ? followUps : cachedFollowUps
  }

  async createFollowUp(input: CreateFollowUpInput): Promise<FollowUp> {
    const remoteId = await this.remoteDataSource.createFollowUp(input)
    const followUp: FollowUp = {
      id: remoteId ?? `fu-${Date.now()}`,
      ...input,
    }
    cachedFollowUps.unshift(followUp)
    return followUp
  }
}
