import type { FollowUp } from '../../domain/entities/FollowUp'

interface FollowUpSectionProps {
  title: string
  items: FollowUp[]
}

export const FollowUpSection = ({ title, items }: FollowUpSectionProps) => (
  <article className="card">
    <h3>{title}</h3>
    {items.length === 0 ? (
      <p>None</p>
    ) : (
      <ul className="list">
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.companyName}</strong>
            <span>{item.lastNote}</span>
            <small>
              {item.owner} - {item.dueDate}
            </small>
          </li>
        ))}
      </ul>
    )}
  </article>
)
