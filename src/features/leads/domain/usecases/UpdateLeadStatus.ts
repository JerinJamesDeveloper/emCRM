import type { LeadStatus } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class UpdateLeadStatus {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(leadId: string, status: LeadStatus): Promise<void> {
    return this.repository.updateLeadStatus(leadId, status)
  }
}

