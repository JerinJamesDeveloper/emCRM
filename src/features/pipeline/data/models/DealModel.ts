import type { Deal, DealStage } from '../../domain/entities/Deal'

const parseStage = (stage: string | undefined): DealStage => {
  if (stage === 'discussion' || stage === 'negotiation' || stage === 'closed') {
    return stage
  }
  return 'prospect'
}

export const mapDeals = (raw: Record<string, Partial<Deal>> | null): Deal[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => ({
    id,
    companyName: item.companyName ?? 'Untitled Company',
    amount: item.amount ?? 0,
    owner: item.owner ?? 'Unassigned',
    stage: parseStage(item.stage),
  }))
}
