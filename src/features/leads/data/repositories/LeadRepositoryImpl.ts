import type {
  CreateLeadInput,
  Lead,
  LeadStatus,
  LeadTimelineEntry,
  UpdateLeadInput,
} from '../../domain/entities/Lead'
import type { LeadRepository } from '../../domain/repositories/LeadRepository'
import { LeadsRemoteDataSource } from '../datasources/LeadsRemoteDataSource'

const mockLeads: Lead[] = [
  {
    id: 'lead-1',
    companyName: 'Northline Logistics',
    industry: 'Logistics',
    phone: '+1 555-0142',
    address: '401 Industrial Ave',
    leadSource: 'map',
    location: 'Austin',
    potential: true,
    contactPerson: 'Arjun Patel',
    contactEmail: 'arjun@northline.com',
    status: 'new',
    priority: 'hot',
    tags: ['Logistics', 'Needs Website', 'Urgent'],
    attachments: ['Proposal-v1.pdf', 'Landing-Screenshot.png'],
    followUpDueDate: '2026-04-07',
    lastContactedAt: '2026-04-05',
    lastActivityAt: '2026-04-05',
    pendingFollowUp: true,
    expectedValue: 3200,
    finalValue: 0,
    dealStage: 'prospect',
    notes: 'Interested in a faster onboarding flow.',
    value: 3200,
    createdAt: '2026-04-04',
  },
  {
    id: 'lead-2',
    companyName: 'Aster Retail Group',
    industry: 'Retail',
    phone: '+1 555-0134',
    address: '12 Market Street',
    leadSource: 'referral',
    location: 'Dallas',
    potential: true,
    contactPerson: 'Megha Rao',
    contactEmail: 'megha@asterretail.com',
    status: 'contacted',
    priority: 'warm',
    tags: ['Retail'],
    attachments: ['Retail-Requirements.pdf'],
    followUpDueDate: '2026-04-09',
    lastContactedAt: '2026-04-03',
    lastActivityAt: '2026-04-03',
    pendingFollowUp: false,
    expectedValue: 5400,
    finalValue: 0,
    dealStage: 'negotiation',
    notes: 'Waiting for internal budget sign-off.',
    value: 5400,
    createdAt: '2026-04-03',
  },
  {
    id: 'lead-3',
    companyName: 'Nova Fit Studios',
    industry: 'Fitness',
    phone: '+1 555-0111',
    address: '88 Wellness Road',
    leadSource: 'other',
    location: 'Houston',
    potential: true,
    contactPerson: 'Rohan Nair',
    contactEmail: 'rohan@novafit.com',
    status: 'interested',
    priority: 'hot',
    tags: ['Fitness', 'Needs Website'],
    attachments: ['Gym-Brand-Kit.pdf'],
    followUpDueDate: '2026-04-07',
    lastContactedAt: '2026-03-31',
    lastActivityAt: '2026-03-31',
    pendingFollowUp: true,
    expectedValue: 8900,
    finalValue: 0,
    dealStage: 'negotiation',
    notes: 'Asks for milestone based payments.',
    value: 8900,
    createdAt: '2026-04-02',
  },
  {
    id: 'lead-4',
    companyName: 'Banyan Foods',
    industry: 'Food & Beverage',
    phone: '+1 555-0188',
    address: '17 Green Park',
    leadSource: 'map',
    location: 'San Jose',
    potential: false,
    contactPerson: 'Isha Verma',
    contactEmail: 'isha@banyanfoods.com',
    status: 'converted',
    priority: 'cold',
    tags: ['Food'],
    attachments: [],
    followUpDueDate: '',
    lastContactedAt: '2026-03-28',
    lastActivityAt: '2026-03-28',
    pendingFollowUp: false,
    expectedValue: 12500,
    finalValue: 11800,
    dealStage: 'closed',
    notes: 'Converted after pilot delivery.',
    value: 12500,
    createdAt: '2026-04-01',
  },
]

const cachedLeads: Lead[] = [...mockLeads]

const mockTimelines: Record<string, LeadTimelineEntry[]> = {
  'lead-1': [
    {
      id: 'tl-1',
      leadId: 'lead-1',
      date: '2026-04-05',
      type: 'message',
      note: 'Initial outreach email sent.',
      nextFollowUpDate: '2026-04-06',
    },
    {
      id: 'tl-2',
      leadId: 'lead-1',
      date: '2026-04-06',
      type: 'follow-up',
      note: 'Follow-up call planned for 4:00 PM.',
      nextFollowUpDate: '2026-04-09',
      outcome: 'call_later',
    },
  ],
  'lead-2': [
    {
      id: 'tl-3',
      leadId: 'lead-2',
      date: '2026-04-03',
      type: 'status',
      note: 'Moved to contacted.',
      nextFollowUpDate: '2026-04-08',
    },
  ],
}

export class LeadRepositoryImpl implements LeadRepository {
  private readonly remoteDataSource: LeadsRemoteDataSource

  constructor(remoteDataSource: LeadsRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getLeads(): Promise<Lead[]> {
    const leads = await this.remoteDataSource.getLeads()
    if (leads.length > 0) {
      return leads
    }
    return cachedLeads
  }

  async getTimelineByLeadId(leadId: string): Promise<LeadTimelineEntry[]> {
    const timeline = await this.remoteDataSource.getTimelineByLeadId(leadId)
    if (timeline.length > 0) {
      return timeline
    }
    return mockTimelines[leadId] ?? []
  }

  async createLead(input: CreateLeadInput): Promise<Lead> {
    const leadData: Omit<Lead, 'id'> = {
      companyName: input.companyName,
      industry: input.industry || 'General',
      phone: input.phone,
      address: input.address || 'Not provided',
      leadSource: input.leadSource,
      location: input.address || 'Unknown',
      potential: input.potential,
      contactPerson: input.contactPerson || 'Unknown',
      contactEmail: 'unknown@example.com',
      status: 'new',
      priority: input.priority,
      tags: input.tags,
      attachments: input.attachments ?? [],
      followUpDueDate: input.firstFollowUpDate,
      lastContactedAt: new Date().toISOString().slice(0, 10),
      lastActivityAt: new Date().toISOString().slice(0, 10),
      pendingFollowUp: Boolean(input.firstFollowUpDate),
      expectedValue: input.expectedValue,
      finalValue: 0,
      dealStage: 'prospect',
      notes: input.notes,
      value: input.expectedValue,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    const remoteId = await this.remoteDataSource.createLead(leadData)
    const lead: Lead = {
      id: remoteId ?? `lead-${Date.now()}`,
      ...leadData,
    }

    cachedLeads.unshift(lead)
    return lead
  }

  async updateLead(input: UpdateLeadInput): Promise<Lead> {
    const existing = cachedLeads.find((item) => item.id === input.id)
    const updatedLead: Lead = {
      id: input.id,
      companyName: input.companyName,
      industry: input.industry || 'General',
      phone: input.phone,
      address: input.address || 'Not provided',
      leadSource: input.leadSource,
      location: existing?.location ?? input.address ?? 'Unknown',
      potential: input.potential,
      contactPerson: input.contactPerson || 'Unknown',
      contactEmail: existing?.contactEmail ?? 'unknown@example.com',
      status: existing?.status ?? 'new',
      priority: input.priority,
      tags: input.tags,
      attachments: input.attachments ?? existing?.attachments ?? [],
      followUpDueDate: input.firstFollowUpDate,
      lastContactedAt: existing?.lastContactedAt ?? new Date().toISOString().slice(0, 10),
      lastActivityAt: new Date().toISOString().slice(0, 10),
      pendingFollowUp: Boolean(input.firstFollowUpDate),
      expectedValue: input.expectedValue,
      finalValue: existing?.finalValue ?? 0,
      dealStage: existing?.dealStage ?? 'prospect',
      notes: input.notes,
      value: input.expectedValue,
      createdAt: existing?.createdAt ?? new Date().toISOString().slice(0, 10),
    }

    if (existing) {
      Object.assign(existing, updatedLead)
    } else {
      cachedLeads.unshift(updatedLead)
    }

    await this.remoteDataSource.updateLead(updatedLead)
    return updatedLead
  }

  async updateLeadStatus(leadId: string, status: LeadStatus): Promise<void> {
    const lead = cachedLeads.find((item) => item.id === leadId)
    if (lead) {
      lead.status = status
      lead.lastActivityAt = new Date().toISOString().slice(0, 10)
      if (status === 'contacted') {
        lead.lastContactedAt = new Date().toISOString().slice(0, 10)
      }
    }
    await this.remoteDataSource.updateLeadStatus(leadId, status)
  }

  async addTimelineEntry(
    leadId: string,
    entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>,
  ): Promise<LeadTimelineEntry> {
    const remoteId = await this.remoteDataSource.addTimelineEntry(leadId, entry)
    const timelineEntry: LeadTimelineEntry = {
      id: remoteId ?? `tl-${Date.now()}`,
      leadId,
      ...entry,
    }
    const existingEntries = mockTimelines[leadId] ?? []
    mockTimelines[leadId] = [timelineEntry, ...existingEntries]
    return timelineEntry
  }
}
