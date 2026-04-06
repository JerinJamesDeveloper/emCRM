import { useMemo } from 'react'
import type { DealStage } from '../../domain/entities/Deal'
import { usePipelineState } from '../state/usePipelineState'
import { KanbanColumn } from '../widgets/KanbanColumn'

const stages: { stage: DealStage; title: string }[] = [
  { stage: 'prospect', title: 'Prospect' },
  { stage: 'discussion', title: 'Discussion' },
  { stage: 'negotiation', title: 'Negotiation' },
  { stage: 'closed', title: 'Closed' },
]

export const PipelinePage = () => {
  const { deals, loading, moveDeal } = usePipelineState()

  const dealsByStage = useMemo(
    () =>
      stages.reduce<Record<DealStage, typeof deals>>(
        (acc, item) => {
          acc[item.stage] = deals.filter((deal) => deal.stage === item.stage)
          return acc
        },
        { prospect: [], discussion: [], negotiation: [], closed: [] },
      ),
    [deals],
  )

  if (loading) {
    return <section className="page">Loading pipeline...</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Pipeline (Deals Kanban)</h2>
        <p>Drag leads across stages: prospect - discussion - negotiation - closed.</p>
      </header>
      <div className="kanban-wrap">
        {stages.map((item) => (
          <KanbanColumn
            key={item.stage}
            title={item.title}
            stage={item.stage}
            deals={dealsByStage[item.stage]}
            onDropDeal={moveDeal}
          />
        ))}
      </div>
    </section>
  )
}
