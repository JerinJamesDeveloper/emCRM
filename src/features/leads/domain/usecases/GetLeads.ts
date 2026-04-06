import type { Lead } from '../entities/Lead'
import type { LeadRepository } from '../repositories/LeadRepository'

export class GetLeads {
  private readonly repository: LeadRepository

  constructor(repository: LeadRepository) {
    this.repository = repository
  }

  execute(): Promise<Lead[]> {
    return this.repository.getLeads()
  }
}
