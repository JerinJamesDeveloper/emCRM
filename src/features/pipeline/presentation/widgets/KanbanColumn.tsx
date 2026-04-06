import type { Deal, DealStage } from '../../domain/entities/Deal'

interface KanbanColumnProps {
  title: string
  stage: DealStage
  deals: Deal[]
  onDropDeal: (dealId: string, stage: DealStage) => void
}

export const KanbanColumn = ({
  title,
  stage,
  deals,
  onDropDeal,
}: KanbanColumnProps) => (
  <article
    className="kanban-column"
    onDragOver={(event) => event.preventDefault()}
    onDrop={(event) => {
      const dealId = event.dataTransfer.getData('text/plain')
      if (dealId) {
        onDropDeal(dealId, stage)
      }
    }}
  >
    <h3>{title}</h3>
    {deals.map((deal) => (
      <div
        key={deal.id}
        className="kanban-card"
        draggable
        onDragStart={(event) => event.dataTransfer.setData('text/plain', deal.id)}
      >
        <strong>{deal.companyName}</strong>
        <span>{deal.owner}</span>
        <small>${deal.amount.toLocaleString()}</small>
      </div>
    ))}
  </article>
)

