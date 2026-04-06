import type {
  Lead,
  LeadPriority,
  LeadTimelineEntry,
  LeadStatus,
} from '../../domain/entities/Lead'

const parseStatus = (status: string | undefined): LeadStatus => {
  if (status === 'contacted' || status === 'interested' || status === 'converted') {
    return status
  }
  return 'new'
}

const parsePriority = (priority: string | undefined): LeadPriority => {
  if (priority === 'hot' || priority === 'warm') {
    return priority
  }
  return 'cold'
}

export const mapLead = (id: string, input: Partial<Lead> | null): Lead => ({
  id,
  companyName: input?.companyName ?? 'Untitled Company',
  industry: input?.industry ?? 'General',
  phone: input?.phone ?? '+1 000-000-0000',
  address: input?.address ?? 'Not provided',
  leadSource: input?.leadSource ?? 'other',
  location: input?.location ?? input?.address ?? 'Unknown',
  potential: input?.potential ?? true,
  contactPerson: input?.contactPerson ?? 'Unknown',
  contactEmail: input?.contactEmail ?? 'unknown@example.com',
  status: parseStatus(input?.status),
  priority: parsePriority(input?.priority),
  tags: input?.tags ?? [],
  attachments: input?.attachments ?? [],
  followUpDueDate: input?.followUpDueDate ?? '',
  lastContactedAt: input?.lastContactedAt ?? input?.createdAt ?? new Date().toISOString(),
  lastActivityAt: input?.lastActivityAt ?? input?.createdAt ?? new Date().toISOString(),
  pendingFollowUp: input?.pendingFollowUp ?? false,
  expectedValue: input?.expectedValue ?? input?.value ?? 0,
  finalValue: input?.finalValue ?? 0,
  dealStage: input?.dealStage ?? 'prospect',
  notes: input?.notes ?? '',
  value: input?.value ?? 0,
  createdAt: input?.createdAt ?? new Date().toISOString(),
})

export const mapTimeline = (
  raw: Record<string, Partial<LeadTimelineEntry>> | null,
): LeadTimelineEntry[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => ({
    id,
    leadId: item.leadId ?? '',
    date: item.date ?? new Date().toISOString(),
    type: item.type ?? 'note',
    note: item.note ?? (item as { summary?: string }).summary ?? '',
    nextFollowUpDate: item.nextFollowUpDate ?? '',
  }))
}
