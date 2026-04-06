import { useEffect, useMemo, useState } from 'react'
import { FollowUpsRemoteDataSource } from '../../../followUps/data/datasources/FollowUpsRemoteDataSource'
import { FollowUpRepositoryImpl } from '../../../followUps/data/repositories/FollowUpRepositoryImpl'
import { CreateFollowUp } from '../../../followUps/domain/usecases/CreateFollowUp'
import type { LeadStatus } from '../../domain/entities/Lead'
import { useLeadsState } from '../state/useLeadsState'

interface LeadDetailPageProps {
  leadId: string
  onBack: () => void
  onEditLead: (leadId: string) => void
}

const statusOptions: LeadStatus[] = ['new', 'contacted', 'interested', 'converted']
const outcomeLabel: Record<string, string> = {
  no_response: 'No response',
  interested: 'Interested',
  call_later: 'Call later',
  rejected: 'Rejected',
}

const daysSince = (value: string): number => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return 999
  }
  return Math.max(0, Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24)))
}

export const LeadDetailPage = ({ leadId, onBack, onEditLead }: LeadDetailPageProps) => {
  const {
    leads,
    timeline,
    loading,
    loadTimeline,
    updateLeadStatus,
    updateLeadLocally,
    addTimelineEntry,
  } = useLeadsState()
  const createFollowUpUseCase = useMemo(() => {
    const dataSource = new FollowUpsRemoteDataSource()
    const repository = new FollowUpRepositoryImpl(dataSource)
    return new CreateFollowUp(repository)
  }, [])
  const lead = useMemo(() => leads.find((item) => item.id === leadId), [leadId, leads])
  const [notes, setNotes] = useState('')
  const [showFollowUpForm, setShowFollowUpForm] = useState(false)
  const [followUpDate, setFollowUpDate] = useState('')
  const [followUpNote, setFollowUpNote] = useState('')
  const [followUpOutcome, setFollowUpOutcome] = useState<
    'no_response' | 'interested' | 'call_later' | 'rejected'
  >('no_response')

  useEffect(() => {
    void loadTimeline(leadId)
  }, [leadId, loadTimeline])

  useEffect(() => {
    setNotes(lead?.notes ?? '')
  }, [lead?.notes])

  if (loading) {
    return <section className="page">Loading lead...</section>
  }

  if (!lead) {
    return (
      <section className="page">
        <button type="button" onClick={onBack}>
          Back to leads
        </button>
        <p>Lead not found.</p>
      </section>
    )
  }

  const phoneDigits = lead.phone.replace(/[^\d+]/g, '')
  const sortedTimeline = [...timeline].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
  const followUpEntries = sortedTimeline.filter((entry) => entry.type === 'follow-up')

  const logTimeline = async (
    type: 'follow-up' | 'note' | 'message' | 'status',
    note: string,
    nextFollowUpDate = '',
    outcome?: 'no_response' | 'interested' | 'call_later' | 'rejected',
  ) => {
    await addTimelineEntry(lead.id, {
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      type,
      note,
      nextFollowUpDate,
      outcome,
    })
  }

  const onCall = async () => {
    await logTimeline('message', `Called at ${new Date().toLocaleTimeString()}`)
    await updateLeadLocally(lead.id, {
      lastContactedAt: new Date().toISOString().slice(0, 10),
      lastActivityAt: new Date().toISOString().slice(0, 10),
    })
    window.location.href = `tel:${phoneDigits}`
  }

  const onWhatsApp = async () => {
    await logTimeline('message', 'WhatsApp sent')
    await updateLeadLocally(lead.id, {
      lastContactedAt: new Date().toISOString().slice(0, 10),
      lastActivityAt: new Date().toISOString().slice(0, 10),
    })
    window.open(`https://wa.me/${phoneDigits.replace('+', '')}`, '_blank')
  }

  const onAddFollowUp = async () => {
    if (!followUpDate || !followUpNote.trim()) {
      return
    }
    await logTimeline('follow-up', followUpNote, followUpDate, followUpOutcome)
    const dueDateObj = new Date(followUpDate)
    const today = new Date()
    const dueDateOnly = dueDateObj.toISOString().slice(0, 10)
    const todayOnly = today.toISOString().slice(0, 10)
    const status =
      dueDateOnly === todayOnly
        ? 'today'
        : dueDateOnly < todayOnly
          ? 'missed'
          : 'upcoming'

    await createFollowUpUseCase.execute({
      leadId: lead.id,
      companyName: lead.companyName,
      owner: lead.contactPerson,
      dueDate: dueDateOnly,
      lastNote: followUpNote,
      status,
    })

    await updateLeadLocally(lead.id, {
      followUpDueDate: followUpDate,
      pendingFollowUp: true,
      lastActivityAt: new Date().toISOString().slice(0, 10),
    })
    setFollowUpDate('')
    setFollowUpNote('')
    setFollowUpOutcome('no_response')
    setShowFollowUpForm(false)
  }

  const onAddNote = async () => {
    const note = window.prompt('Add note')
    if (!note) {
      return
    }
    await logTimeline('note', note)
    await updateLeadLocally(lead.id, {
      notes: `${lead.notes}\n${note}`.trim(),
      lastActivityAt: new Date().toISOString().slice(0, 10),
    })
  }

  const onCreateDeal = async () => {
    await updateLeadLocally(lead.id, {
      dealStage: 'negotiation',
      status: 'converted',
      finalValue: lead.finalValue || lead.expectedValue,
      lastActivityAt: new Date().toISOString().slice(0, 10),
    })
    await logTimeline('status', 'Deal created')
  }

  const noFollowUpDays = daysSince(lead.followUpDueDate || lead.lastActivityAt)
  const showNoFollowUpAlert = noFollowUpDays >= 5
  const highValue = lead.expectedValue >= 10000

  return (
    <section className="page lead-detail-page">
      <header className="lead-detail-header">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <div className="lead-detail-heading">
          <h2>{lead.companyName}</h2>
          <p>{lead.industry}</p>
          <div className="lead-command-tags">
            <span className={`priority-chip ${lead.priority}`}>Priority: {lead.priority}</span>
            <span className="potential-chip">Potential: {lead.potential ? 'Yes' : 'No'}</span>
            <span className="value-chip">Lead value: ₹{lead.expectedValue.toLocaleString()}</span>
          </div>
        </div>
        <select
          value={lead.status}
          onChange={(event) =>
            void updateLeadStatus(lead.id, event.target.value as LeadStatus)
          }
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </header>

      <section className="lead-quick-actions command">
        <button type="button" onClick={() => void onCall()}>
          Call
        </button>
        <button type="button" onClick={() => void onWhatsApp()}>
          WhatsApp
        </button>
        <button type="button" onClick={() => setShowFollowUpForm((prev) => !prev)}>
          Add Follow-up
        </button>
        <button type="button" onClick={() => void onAddNote()}>
          Add Note
        </button>
        <button type="button" className="primary-btn" onClick={() => void onCreateDeal()}>
          Create Deal
        </button>
      </section>

      {showFollowUpForm ? (
        <article className="card">
          <h3>Add Follow-up</h3>
          <label>
            <span>Date</span>
            <input
              type="date"
              value={followUpDate}
              onChange={(event) => setFollowUpDate(event.target.value)}
            />
          </label>
          <label>
            <span>Note</span>
            <textarea
              rows={3}
              value={followUpNote}
              onChange={(event) => setFollowUpNote(event.target.value)}
              placeholder="Write follow-up context"
            />
          </label>
          <label>
            <span>Outcome</span>
            <select
              value={followUpOutcome}
              onChange={(event) =>
                setFollowUpOutcome(
                  event.target.value as
                    | 'no_response'
                    | 'interested'
                    | 'call_later'
                    | 'rejected',
                )
              }
            >
              <option value="no_response">No response</option>
              <option value="interested">Interested</option>
              <option value="call_later">Call later</option>
              <option value="rejected">Rejected</option>
            </select>
          </label>
          <button type="button" className="primary-btn" onClick={() => void onAddFollowUp()}>
            Save Follow-up
          </button>
        </article>
      ) : null}

      <article className="card">
        <h3>Activity Timeline</h3>
        <ul className="timeline-list">
          {sortedTimeline.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.date}</strong>
              <span>{entry.note}</span>
              <small>{entry.type}</small>
            </li>
          ))}
        </ul>
      </article>

      <article className="card">
        <h3>Follow-up System</h3>
        {followUpEntries.length === 0 ? (
          <p>No follow-ups yet.</p>
        ) : (
          <ul className="timeline-list">
            {followUpEntries.map((entry) => (
              <li key={entry.id}>
                <strong>{entry.date}</strong>
                <span>{entry.note}</span>
                <small>
                  Outcome: {entry.outcome ? outcomeLabel[entry.outcome] : 'Not recorded'} | Next:{' '}
                  {entry.nextFollowUpDate || 'Not set'}
                </small>
              </li>
            ))}
          </ul>
        )}
      </article>

      <article className="card">
        <h3>Deal Section</h3>
        <p>Expected value: ₹{lead.expectedValue.toLocaleString()}</p>
        <p>Negotiated value: ₹{lead.finalValue.toLocaleString()}</p>
        <p>Status: {lead.dealStage}</p>
        <button type="button" className="primary-btn" onClick={() => void onCreateDeal()}>
          Convert to Deal
        </button>
      </article>

      <article className="card">
        <h3>Attachments</h3>
        {lead.attachments.length === 0 ? (
          <p>No attachments yet.</p>
        ) : (
          <ul className="list">
            {lead.attachments.map((attachment) => (
              <li key={attachment}>{attachment}</li>
            ))}
          </ul>
        )}
      </article>

      <article className="card">
        <h3>Lead Insights</h3>
        {showNoFollowUpAlert ? <p>No follow-up in {noFollowUpDays} days. Action needed.</p> : null}
        {highValue ? <p>High value lead. Act fast.</p> : null}
        {!showNoFollowUpAlert && !highValue ? <p>Lead activity is stable.</p> : null}
      </article>

      <article className="card">
        <h3>Notes</h3>
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Add free notes for this lead..."
          rows={5}
        />
      </article>

      <footer className="lead-detail-actions">
        <button type="button" onClick={() => setShowFollowUpForm(true)}>
          Add Follow-up
        </button>
        <button type="button" onClick={() => onEditLead(lead.id)}>
          Edit Lead
        </button>
        <button type="button" className="primary-btn" onClick={() => void onCreateDeal()}>
          Convert to Deal
        </button>
      </footer>
    </section>
  )
}
