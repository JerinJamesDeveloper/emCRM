import type { Payment } from '../entities/Payment'
import type { FinanceRepository } from '../repositories/FinanceRepository'

export class GetPayments {
  private readonly repository: FinanceRepository

  constructor(repository: FinanceRepository) {
    this.repository = repository
  }

  execute(): Promise<Payment[]> {
    return this.repository.getPayments()
  }
}
