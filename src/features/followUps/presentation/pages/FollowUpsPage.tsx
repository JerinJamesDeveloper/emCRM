import { useMemo, useState } from 'react'
import type { FollowUpStatus } from '../../domain/entities/FollowUp'
import { useFollowUpsState } from '../state/useFollowUpsState'

interface FollowUpsPageProps {
  onOpenLead: (leadId: string) => void
}

const tabs: { key: FollowUpStatus; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'missed', label: 'Missed' },
]

export const FollowUpsPage = ({ onOpenLead }: FollowUpsPageProps) => {
  const { all, loading, markDone, reschedule } = useFollowUpsState()
  const [activeTab, setActiveTab] = useState<FollowUpStatus>('today')

  const currentItems = useMemo(
    () => all.filter((item) => item.status === activeTab),
    [activeTab, all],
  )

  if (loading) {
    return <section className="page">Loading follow-ups...</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Follow-ups</h2>
        <p>Who to contact today.</p>
      </header>

      <div className="followup-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`chip ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="followup-list">
        {currentItems.length === 0 ? <p>No follow-ups in this tab.</p> : null}
        {currentItems.map((item) => (
          <article
            key={item.id}
            className="followup-item"
            role="button"
            tabIndex={0}
            onClick={() => onOpenLead(item.leadId)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onOpenLead(item.leadId)
              }
            }}
          >
            <div className="followup-item-head">
              <strong>{item.companyName}</strong>
              {item.status === 'missed' ? <span className="followup-missed">Missed</span> : null}
            </div>
            <p>{item.lastNote}</p>
            <small>Due: {item.dueDate}</small>
            <div
              className="followup-item-actions"
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
            >
              <button type="button" onClick={() => markDone(item.id)}>
                Done
              </button>
              <button type="button" onClick={() => reschedule(item.id)}>
                Reschedule
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
