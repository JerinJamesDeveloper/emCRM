import type { PaymentStatus } from '../../domain/entities/Payment'

interface PaymentStatusBadgeProps {
  status: PaymentStatus
}

export const PaymentStatusBadge = ({ status }: PaymentStatusBadgeProps) => (
  <span className={`badge ${status}`}>{status}</span>
)

