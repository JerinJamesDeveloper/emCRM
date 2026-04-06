import type { FollowUp, FollowUpStatus } from '../../domain/entities/FollowUp'

const parseStatus = (status: string | undefined): FollowUpStatus => {
  if (status === 'today' || status === 'missed') {
    return status
  }
  return 'upcoming'
}

export const mapFollowUps = (
  raw: Record<string, Partial<FollowUp>> | null,
): FollowUp[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => {
    const legacyNote = (item as { note?: string }).note
    return {
      id,
      leadId: item.leadId ?? '',
      companyName: item.companyName ?? 'Untitled Company',
      owner: item.owner ?? 'Unassigned',
      dueDate: item.dueDate ?? new Date().toISOString().slice(0, 10),
      status: parseStatus(item.status),
      lastNote: item.lastNote ?? legacyNote ?? '',
    }
  })
}
