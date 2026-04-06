import type { Lead, UpdateLeadInput } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class UpdateLead {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(input: UpdateLeadInput): Promise<Lead> {
    return this.repository.updateLead(input)
  }
}

