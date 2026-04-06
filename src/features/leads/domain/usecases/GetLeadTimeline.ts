import type { LeadTimelineEntry } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class GetLeadTimeline {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(leadId: string): Promise<LeadTimelineEntry[]> {
    return this.repository.getTimelineByLeadId(leadId)
  }
}
