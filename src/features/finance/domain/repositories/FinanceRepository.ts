import type { Payment } from '../entities/Payment'

export interface FinanceRepository {
  getPayments(): Promise<Payment[]>
}

