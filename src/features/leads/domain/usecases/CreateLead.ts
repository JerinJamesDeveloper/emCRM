import type { CreateLeadInput, Lead } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class CreateLead {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(input: CreateLeadInput): Promise<Lead> {
    return this.repository.createLead(input)
  }
}

