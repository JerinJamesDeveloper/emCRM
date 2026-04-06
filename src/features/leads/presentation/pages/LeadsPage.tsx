import { useMemo, useState } from 'react'
import type { Lead, LeadStatus } from '../../domain/entities/Lead'
import { LeadStatusBadge } from '../widgets/LeadStatusBadge'
import { useLeadsState } from '../state/useLeadsState'

interface LeadsPageProps {
  onOpenLead: (leadId: string) => void
  onAddLead: () => void
}

type LeadFilter = 'all' | LeadStatus
type SortOption = 'due_today' | 'new_leads' | 'high_value' | 'no_activity'
type PotentialFilter = 'all' | 'yes' | 'no'

const filterChips: { key: LeadFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'interested', label: 'Interested' },
  { key: 'converted', label: 'Converted' },
]

const toDate = (value: string): Date | null => {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return null
  }
  return parsed
}

const dateDiffInDays = (from: string, to: Date): number => {
  const fromDate = toDate(from)
  if (!fromDate) {
    return 999
  }
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.max(0, Math.floor((to.getTime() - fromDate.getTime()) / msPerDay))
}

const isSameDay = (value: string, compareTo: Date): boolean => {
  const date = toDate(value)
  if (!date) {
    return false
  }
  return date.toISOString().slice(0, 10) === compareTo.toISOString().slice(0, 10)
}

export const LeadsPage = ({ onOpenLead, onAddLead }: LeadsPageProps) => {
  const { leads, loading, error, updateLeadStatus, updateLeadLocally } = useLeadsState()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<LeadFilter>('all')
  const [sortBy, setSortBy] = useState<SortOption>('due_today')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<LeadFilter>('all')
  const [potentialFilter, setPotentialFilter] = useState<PotentialFilter>('all')
  const [swipeStart, setSwipeStart] = useState<{ leadId: string; x: number } | null>(null)

  const now = new Date()
  const todayString = now.toISOString().slice(0, 10)

  const industries = useMemo(
    () => ['all', ...Array.from(new Set(leads.map((lead) => lead.industry))).sort()],
    [leads],
  )
  const locations = useMemo(
    () => ['all', ...Array.from(new Set(leads.map((lead) => lead.location))).sort()],
    [leads],
  )

  const filteredLeads = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    const list = leads.filter((lead) => {
      const matchesChip = activeFilter === 'all' || lead.status === activeFilter
      const matchesSearch =
        `${lead.companyName} ${lead.industry} ${lead.phone} ${lead.location}`
          .toLowerCase()
          .includes(query)
      const matchesIndustry = industryFilter === 'all' || lead.industry === industryFilter
      const matchesLocation = locationFilter === 'all' || lead.location === locationFilter
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
      const matchesPotential =
        potentialFilter === 'all' ||
        (potentialFilter === 'yes' ? lead.potential : !lead.potential)

      return (
        matchesChip &&
        matchesSearch &&
        matchesIndustry &&
        matchesLocation &&
        matchesStatus &&
        matchesPotential
      )
    })

    return list.sort((a, b) => {
      if (sortBy === 'new_leads') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      if (sortBy === 'high_value') {
        return (b.expectedValue || b.value) - (a.expectedValue || a.value)
      }
      if (sortBy === 'no_activity') {
        return (
          dateDiffInDays(b.lastActivityAt, now) - dateDiffInDays(a.lastActivityAt, now)
        )
      }

      const aDue = isSameDay(a.followUpDueDate, now) ? 0 : 1
      const bDue = isSameDay(b.followUpDueDate, now) ? 0 : 1
      if (aDue !== bDue) {
        return aDue - bDue
      }
      return (b.expectedValue || b.value) - (a.expectedValue || a.value)
    })
  }, [
    activeFilter,
    industryFilter,
    leads,
    locationFilter,
    now,
    potentialFilter,
    searchQuery,
    sortBy,
    statusFilter,
  ])

  const markContacted = async (lead: Lead) => {
    await updateLeadStatus(lead.id, 'contacted')
    await updateLeadLocally(lead.id, {
      lastContactedAt: todayString,
      lastActivityAt: todayString,
    })
  }

  const addFollowUp = async (lead: Lead) => {
    const next = new Date()
    next.setDate(next.getDate() + 1)
    await updateLeadLocally(lead.id, {
      pendingFollowUp: true,
      followUpDueDate: next.toISOString().slice(0, 10),
      lastActivityAt: todayString,
    })
  }

  const onSwipeEnd = async (lead: Lead, endX: number) => {
    if (!swipeStart || swipeStart.leadId !== lead.id) {
      return
    }
    const delta = endX - swipeStart.x
    setSwipeStart(null)

    if (delta > 70) {
      await markContacted(lead)
    } else if (delta < -70) {
      await addFollowUp(lead)
    }
  }

  if (loading) {
    return <section className="page">Loading leads...</section>
  }

  if (error) {
    return <section className="page">{error}</section>
  }

  return (
    <section className="page leads-page">
      <header className="leads-topbar">
        <h2>Leads</h2>
        <div className="leads-topbar-actions">
          <button type="button" className="icon-btn" aria-label="Search leads">
            Search
          </button>
          <button type="button" className="primary-btn" onClick={onAddLead}>
            Add Lead
          </button>
        </div>
      </header>

      <input
        className="lead-search-input"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search company, industry, phone, location"
      />

      <div className="lead-filter-row">
        {filterChips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            className={`chip ${activeFilter === chip.key ? 'active' : ''}`}
            onClick={() => setActiveFilter(chip.key)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="lead-advanced-filters">
        <select value={industryFilter} onChange={(event) => setIndustryFilter(event.target.value)}>
          <option value="all">Industry: All</option>
          {industries
            .filter((item) => item !== 'all')
            .map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
        </select>
        <select value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)}>
          <option value="all">Location: All</option>
          {locations
            .filter((item) => item !== 'all')
            .map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
        </select>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value as LeadFilter)}
        >
          <option value="all">Status: All</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="interested">Interested</option>
          <option value="converted">Converted</option>
        </select>
        <select
          value={potentialFilter}
          onChange={(event) => setPotentialFilter(event.target.value as PotentialFilter)}
        >
          <option value="all">Potential: All</option>
          <option value="yes">Potential: Yes</option>
          <option value="no">Potential: No</option>
        </select>
      </div>

      <div className="lead-sort-row">
        <label htmlFor="lead-sort">Sort</label>
        <select
          id="lead-sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value as SortOption)}
        >
          <option value="due_today">Follow-up due today</option>
          <option value="new_leads">New leads</option>
          <option value="high_value">High value</option>
          <option value="no_activity">No activity</option>
        </select>
      </div>

      <div className="lead-list">
        {filteredLeads.map((lead) => {
          const lastContactedDays = dateDiffInDays(lead.lastContactedAt, now)
          const noActivityDays = dateDiffInDays(lead.lastActivityAt, now)
          const isNoActivityRisk = noActivityDays >= 7

          return (
            <article
              key={lead.id}
              className="lead-tile"
              role="button"
              tabIndex={0}
              onClick={() => onOpenLead(lead.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  onOpenLead(lead.id)
                }
              }}
              onPointerDown={(event) => setSwipeStart({ leadId: lead.id, x: event.clientX })}
              onPointerUp={(event) => void onSwipeEnd(lead, event.clientX)}
              onPointerLeave={() => setSwipeStart(null)}
            >
              <div className="lead-title-row">
                <h3>{lead.companyName}</h3>
                <span className={`priority-dot ${lead.priority}`} aria-label={lead.priority} />
              </div>
              <p className="lead-industry">Industry: {lead.industry}</p>
              <p>Phone: {lead.phone}</p>
              <p>Location: {lead.location}</p>
              <p className="lead-activity">Last contacted: {lastContactedDays} days ago</p>
              <p className={isNoActivityRisk ? 'lead-no-activity risk' : 'lead-no-activity'}>
                No activity: {noActivityDays} days {isNoActivityRisk ? 'Warning' : ''}
              </p>
              <div className="lead-tile-row">
                <LeadStatusBadge status={lead.status} />
                {lead.pendingFollowUp ? (
                  <span className="follow-up-alert">Follow-up pending</span>
                ) : null}
              </div>

              <div
                className="quick-actions always-visible"
                onClick={(event) => event.stopPropagation()}
                onPointerDown={(event) => event.stopPropagation()}
              >
                <a className="big-action-btn" href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`}>
                  Call
                </a>
                <a
                  className="big-action-btn"
                  href={`https://wa.me/${lead.phone.replace(/[^\d]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="big-action-btn"
                  onClick={() => void addFollowUp(lead)}
                >
                  Add Follow-up
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <button type="button" className="fab-add-lead" onClick={onAddLead}>
        +
      </button>
    </section>
  )
}

