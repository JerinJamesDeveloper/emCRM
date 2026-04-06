import type { LeadTimelineEntry } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class AddTimelineEntry {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(
    leadId: string,
    entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>,
  ): Promise<LeadTimelineEntry> {
    return this.repository.addTimelineEntry(leadId, entry)
  }
}

