import type { LeadTimelineEntry } from '../../domain/entities/Lead'

interface TimelineListProps {
  entries: LeadTimelineEntry[]
}

export const TimelineList = ({ entries }: TimelineListProps) => {
  if (entries.length === 0) {
    return <p>No activity yet.</p>
  }

  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <ul className="timeline-list">
      {sortedEntries.map((entry) => (
        <li key={entry.id}>
          <strong>{entry.date}</strong>
          <span>{entry.note}</span>
          <small>Next follow-up: {entry.nextFollowUpDate || 'Not set'}</small>
        </li>
      ))}
    </ul>
  )
}
