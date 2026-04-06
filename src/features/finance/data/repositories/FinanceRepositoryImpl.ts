import type { Payment } from '../../domain/entities/Payment'
import type { FinanceRepository } from '../../domain/repositories/FinanceRepository'
import { FinanceRemoteDataSource } from '../datasources/FinanceRemoteDataSource'

const mockPayments: Payment[] = [
  {
    id: 'pay-1',
    companyName: 'Banyan Foods',
    dealName: 'Customer Portal',
    amount: 12500,
    paidAmount: 10000,
    dueDate: '2026-04-08',
    status: 'pending',
  },
  {
    id: 'pay-2',
    companyName: 'Aster Retail Group',
    dealName: 'Billing API',
    amount: 5400,
    paidAmount: 5400,
    dueDate: '2026-03-30',
    status: 'paid',
  },
  {
    id: 'pay-3',
    companyName: 'Northline Logistics',
    dealName: 'Lead Nurture Package',
    amount: 3200,
    paidAmount: 0,
    dueDate: '2026-04-02',
    status: 'overdue',
  },
]

export class FinanceRepositoryImpl implements FinanceRepository {
  private readonly remoteDataSource: FinanceRemoteDataSource

  constructor(remoteDataSource: FinanceRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  async getPayments(): Promise<Payment[]> {
    const payments = await this.remoteDataSource.getPayments()
    return payments.length > 0 ? payments : mockPayments
  }
}
