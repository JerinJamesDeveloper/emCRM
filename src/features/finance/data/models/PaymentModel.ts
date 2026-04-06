import type { Payment, PaymentStatus } from '../../domain/entities/Payment'

const parseStatus = (status: string | undefined): PaymentStatus => {
  if (status === 'paid' || status === 'overdue') {
    return status
  }
  return 'pending'
}

export const mapPayments = (
  raw: Record<string, Partial<Payment>> | null,
): Payment[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => ({
    id,
    companyName: item.companyName ?? 'Untitled Company',
    dealName: item.dealName ?? 'Untitled Deal',
    amount: item.amount ?? 0,
    paidAmount: item.paidAmount ?? 0,
    dueDate: item.dueDate ?? new Date().toISOString().slice(0, 10),
    status: parseStatus(item.status),
  }))
}

