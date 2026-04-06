import { useEffect, useMemo, useState } from 'react'
import { PipelineRemoteDataSource } from '../../data/datasources/PipelineRemoteDataSource'
import { PipelineRepositoryImpl } from '../../data/repositories/PipelineRepositoryImpl'
import type { Deal, DealStage } from '../../domain/entities/Deal'
import { GetDeals } from '../../domain/usecases/GetDeals'
import { UpdateDealStage } from '../../domain/usecases/UpdateDealStage'

interface PipelineState {
  deals: Deal[]
  loading: boolean
  moveDeal: (dealId: string, stage: DealStage) => Promise<void>
}

export const usePipelineState = (): PipelineState => {
  const repository = useMemo(() => {
    const dataSource = new PipelineRemoteDataSource()
    return new PipelineRepositoryImpl(dataSource)
  }, [])

  const getDealsUseCase = useMemo(() => new GetDeals(repository), [repository])
  const updateDealStageUseCase = useMemo(
    () => new UpdateDealStage(repository),
    [repository],
  )

  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      const value = await getDealsUseCase.execute()
      if (!isMounted) {
        return
      }
      setDeals(value)
      setLoading(false)
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [getDealsUseCase])

  const moveDeal = async (dealId: string, stage: DealStage): Promise<void> => {
    setDeals((current) =>
      current.map((deal) => (deal.id === dealId ? { ...deal, stage } : deal)),
    )
    await updateDealStageUseCase.execute(dealId, stage)
  }

  return { deals, loading, moveDeal }
}

