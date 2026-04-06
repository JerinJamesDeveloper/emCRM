import { useEffect, useMemo, useState } from 'react'
import { FinanceRemoteDataSource } from '../../data/datasources/FinanceRemoteDataSource'
import { FinanceRepositoryImpl } from '../../data/repositories/FinanceRepositoryImpl'
import type { Payment } from '../../domain/entities/Payment'
import { GetPayments } from '../../domain/usecases/GetPayments'

interface FinanceState {
  payments: Payment[]
  loading: boolean
}

export const useFinanceState = (): FinanceState => {
  const useCase = useMemo(() => {
    const dataSource = new FinanceRemoteDataSource()
    const repository = new FinanceRepositoryImpl(dataSource)
    return new GetPayments(repository)
  }, [])

  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      const value = await useCase.execute()
      if (!isMounted) {
        return
      }
      setPayments(value)
      setLoading(false)
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [useCase])

  return { payments, loading }
}

