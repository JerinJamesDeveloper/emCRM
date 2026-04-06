export type PaymentStatus = 'paid' | 'pending' | 'overdue'

export interface Payment {
  id: string
  companyName: string
  dealName: string
  amount: number
  paidAmount: number
  dueDate: string
  status: PaymentStatus
}

