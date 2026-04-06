export type FollowUpStatus = 'upcoming' | 'today' | 'missed'

export interface FollowUp {
  id: string
  leadId: string
  companyName: string
  owner: string
  dueDate: string
  status: FollowUpStatus
  lastNote: string
}

export interface CreateFollowUpInput {
  leadId: string
  companyName: string
  owner: string
  dueDate: string
  lastNote: string
  status: FollowUpStatus
}
