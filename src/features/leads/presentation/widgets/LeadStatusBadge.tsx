import type { LeadStatus } from '../../domain/entities/Lead'

interface LeadStatusBadgeProps {
  status: LeadStatus
}

export const LeadStatusBadge = ({ status }: LeadStatusBadgeProps) => (
  <span className={`badge ${status}`}>{status}</span>
)

