export type LeadStatus = 'new' | 'contacted' | 'interested' | 'converted'
export type LeadPriority = 'hot' | 'warm' | 'cold'

export interface Lead {
  id: string
  companyName: string
  industry: string
  phone: string
  address: string
  leadSource: 'map' | 'referral' | 'other'
  location: string
  potential: boolean
  contactPerson: string
  contactEmail: string
  status: LeadStatus
  priority: LeadPriority
  tags: string[]
  attachments: string[]
  followUpDueDate: string
  lastContactedAt: string
  lastActivityAt: string
  pendingFollowUp: boolean
  expectedValue: number
  finalValue: number
  dealStage: 'prospect' | 'discussion' | 'negotiation' | 'closed'
  notes: string
  value: number
  createdAt: string
}

export interface CreateLeadInput {
  companyName: string
  industry: string
  phone: string
  address?: string
  contactPerson: string
  leadSource: 'map' | 'referral' | 'other'
  expectedValue: number
  potential: boolean
  priority: LeadPriority
  tags: string[]
  attachments?: string[]
  firstFollowUpDate: string
  notes: string
}

export interface UpdateLeadInput extends CreateLeadInput {
  id: string
}

export interface LeadTimelineEntry {
  id: string
  leadId: string
  date: string
  type: 'follow-up' | 'note' | 'message' | 'status'
  note: string
  nextFollowUpDate: string
  outcome?: 'no_response' | 'interested' | 'call_later' | 'rejected'
}
