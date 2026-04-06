import type {
  CreateLeadInput,
  Lead,
  LeadStatus,
  LeadTimelineEntry,
  UpdateLeadInput,
} from '../entities/Lead'

export interface LeadRepository {
  getLeads(): Promise<Lead[]>
  getTimelineByLeadId(leadId: string): Promise<LeadTimelineEntry[]>
  createLead(input: CreateLeadInput): Promise<Lead>
  updateLead(input: UpdateLeadInput): Promise<Lead>
  updateLeadStatus(leadId: string, status: LeadStatus): Promise<void>
  addTimelineEntry(
    leadId: string,
    entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>,
  ): Promise<LeadTimelineEntry>
}
