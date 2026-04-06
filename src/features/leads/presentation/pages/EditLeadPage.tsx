import { useEffect, useMemo, useState } from 'react'
import { LeadsRemoteDataSource } from '../../data/datasources/LeadsRemoteDataSource'
import { LeadRepositoryImpl } from '../../data/repositories/LeadRepositoryImpl'
import type { LeadPriority, UpdateLeadInput } from '../../domain/entities/Lead'
import { UpdateLead } from '../../domain/usecases/UpdateLead'
import { useLeadsState } from '../state/useLeadsState'

interface EditLeadPageProps {
  leadId: string
  onBack: () => void
  onUpdated: (leadId: string) => void
}

type LeadSource = 'map' | 'referral' | 'other'

export const EditLeadPage = ({ leadId, onBack, onUpdated }: EditLeadPageProps) => {
  const { leads, loading } = useLeadsState()
  const lead = leads.find((item) => item.id === leadId)
  const updateLeadUseCase = useMemo(() => {
    const dataSource = new LeadsRemoteDataSource()
    const repository = new LeadRepositoryImpl(dataSource)
    return new UpdateLead(repository)
  }, [])

  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [contactPerson, setContactPerson] = useState('')
  const [leadSource, setLeadSource] = useState<LeadSource>('other')
  const [expectedValue, setExpectedValue] = useState('')
  const [potential, setPotential] = useState(true)
  const [priority, setPriority] = useState<LeadPriority>('warm')
  const [tagsText, setTagsText] = useState('')
  const [firstFollowUpDate, setFirstFollowUpDate] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!lead) {
      return
    }
    setCompanyName(lead.companyName)
    setIndustry(lead.industry)
    setPhone(lead.phone)
    setAddress(lead.address)
    setContactPerson(lead.contactPerson)
    setLeadSource(lead.leadSource)
    setExpectedValue(String(lead.expectedValue))
    setPotential(lead.potential)
    setPriority(lead.priority)
    setTagsText(lead.tags.join(', '))
    setFirstFollowUpDate(lead.followUpDueDate)
    setNotes(lead.notes)
  }, [lead])

  if (loading) {
    return <section className="page">Loading lead...</section>
  }

  if (!lead) {
    return (
      <section className="page">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <p>Lead not found.</p>
      </section>
    )
  }

  const onUpdateLead = async () => {
    if (!companyName.trim() || !phone.trim()) {
      setError('Company Name and Phone Number are required.')
      return
    }

    setSaving(true)
    setError(null)

    const input: UpdateLeadInput = {
      id: lead.id,
      companyName: companyName.trim(),
      industry: industry.trim(),
      phone: phone.trim(),
      address: address.trim() || undefined,
      contactPerson: contactPerson.trim(),
      leadSource,
      expectedValue: Number(expectedValue) || 0,
      potential,
      priority,
      tags: tagsText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      firstFollowUpDate,
      notes: notes.trim(),
    }

    try {
      const updatedLead = await updateLeadUseCase.execute(input)
      onUpdated(updatedLead.id)
    } catch {
      setError('Could not update lead right now.')
      setSaving(false)
    }
  }

  return (
    <section className="page add-lead-page">
      <header className="add-lead-header">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <h2>Edit Lead</h2>
      </header>

      <article className="card add-lead-form">
        <label>
          <span>Company Name *</span>
          <input
            autoFocus
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
          />
        </label>

        <label>
          <span>Industry / Field</span>
          <input value={industry} onChange={(event) => setIndustry(event.target.value)} />
        </label>

        <label>
          <span>Phone Number *</span>
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </label>

        <label>
          <span>Address (optional)</span>
          <input value={address} onChange={(event) => setAddress(event.target.value)} />
        </label>

        <label>
          <span>Contact Person</span>
          <input
            value={contactPerson}
            onChange={(event) => setContactPerson(event.target.value)}
          />
        </label>

        <label>
          <span>Lead Source</span>
          <select
            value={leadSource}
            onChange={(event) => setLeadSource(event.target.value as LeadSource)}
          >
            <option value="map">Map</option>
            <option value="referral">Referral</option>
            <option value="other">Other</option>
          </select>
        </label>

        <label>
          <span>Expected deal value (₹)</span>
          <input
            type="number"
            min="0"
            value={expectedValue}
            onChange={(event) => setExpectedValue(event.target.value)}
          />
        </label>

        <label>
          <span>Potential Lead</span>
          <select
            value={potential ? 'yes' : 'no'}
            onChange={(event) => setPotential(event.target.value === 'yes')}
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>

        <label>
          <span>Priority</span>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value as LeadPriority)}
          >
            <option value="hot">Hot</option>
            <option value="warm">Warm</option>
            <option value="cold">Cold</option>
          </select>
        </label>

        <label>
          <span>Tags (comma separated)</span>
          <input value={tagsText} onChange={(event) => setTagsText(event.target.value)} />
        </label>

        <label>
          <span>First Follow-up Date</span>
          <input
            type="date"
            value={firstFollowUpDate}
            onChange={(event) => setFirstFollowUpDate(event.target.value)}
          />
        </label>

        <label>
          <span>Notes (initial context)</span>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
          />
        </label>

        <label>
          <span>Status</span>
          <input value={lead.status} readOnly />
        </label>

        {error ? <p className="form-error">{error}</p> : null}
      </article>

      <footer className="add-lead-actions">
        <button type="button" onClick={onBack}>
          Cancel
        </button>
        <button type="button" className="primary-btn" onClick={onUpdateLead} disabled={saving}>
          {saving ? 'Updating...' : 'Update Lead'}
        </button>
      </footer>
    </section>
  )
}
