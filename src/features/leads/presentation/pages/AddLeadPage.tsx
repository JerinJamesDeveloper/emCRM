import { useMemo, useState } from 'react'
import { LeadsRemoteDataSource } from '../../data/datasources/LeadsRemoteDataSource'
import { LeadRepositoryImpl } from '../../data/repositories/LeadRepositoryImpl'
import type { CreateLeadInput, LeadPriority } from '../../domain/entities/Lead'
import { CreateLead } from '../../domain/usecases/CreateLead'

interface AddLeadPageProps {
  onBack: () => void
  onSaved: (leadId: string) => void
}

type LeadSource = 'map' | 'referral' | 'other'

export const AddLeadPage = ({ onBack, onSaved }: AddLeadPageProps) => {
  const createLeadUseCase = useMemo(() => {
    const dataSource = new LeadsRemoteDataSource()
    const repository = new LeadRepositoryImpl(dataSource)
    return new CreateLead(repository)
  }, [])

  const [companyName, setCompanyName] = useState('')
  const [industry, setIndustry] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [contactPerson, setContactPerson] = useState('')
  const [leadSource, setLeadSource] = useState<LeadSource>('map')
  const [expectedValue, setExpectedValue] = useState('')
  const [potential, setPotential] = useState(true)
  const [priority, setPriority] = useState<LeadPriority>('warm')
  const [tagsText, setTagsText] = useState('')
  const [firstFollowUpDate, setFirstFollowUpDate] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const saveLead = async () => {
    if (!companyName.trim() || !phone.trim()) {
      setError('Company Name and Phone Number are required.')
      return
    }

    setSaving(true)
    setError(null)

    const input: CreateLeadInput = {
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
      const createdLead = await createLeadUseCase.execute(input)
      onSaved(createdLead.id)
    } catch {
      setError('Could not save lead right now.')
      setSaving(false)
    }
  }

  return (
    <section className="page add-lead-page">
      <header className="add-lead-header">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <h2>Add Lead</h2>
      </header>

      <article className="card add-lead-form">
        <label>
          <span>Company Name *</span>
          <input
            autoFocus
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            placeholder="Enter company name"
          />
        </label>

        <label>
          <span>Industry / Field</span>
          <input
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
            placeholder="e.g. Logistics, Retail"
          />
        </label>

        <label>
          <span>Phone Number *</span>
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Enter phone number"
          />
        </label>

        <label>
          <span>Address (optional)</span>
          <input
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Address"
          />
        </label>

        <label>
          <span>Contact Person</span>
          <input
            value={contactPerson}
            onChange={(event) => setContactPerson(event.target.value)}
            placeholder="Contact person"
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
            placeholder="Enter expected value"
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
          <input
            value={tagsText}
            onChange={(event) => setTagsText(event.target.value)}
            placeholder="Restaurant, Needs Website, Urgent"
          />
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
            placeholder="Owner busy, call evening"
            rows={4}
          />
        </label>

        <label>
          <span>Status (Default)</span>
          <input value="New" readOnly />
        </label>

        {error ? <p className="form-error">{error}</p> : null}
      </article>

      <footer className="add-lead-actions">
        <button type="button" onClick={onBack}>
          Cancel
        </button>
        <button type="button" className="primary-btn" onClick={saveLead} disabled={saving}>
          {saving ? 'Saving...' : 'Save Lead'}
        </button>
      </footer>
    </section>
  )
}
