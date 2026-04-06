import { firebaseGet } from '../../../../core/network/firebaseHttpClient'
import type { Payment } from '../../domain/entities/Payment'
import { mapPayments } from '../models/PaymentModel'

export class FinanceRemoteDataSource {
  async getPayments(): Promise<Payment[]> {
    const response = await firebaseGet<Record<string, Partial<Payment>>>('payments')
    return mapPayments(response)
  }
}

