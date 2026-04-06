import { useCallback, useEffect, useMemo, useState } from 'react'
import { LeadsRemoteDataSource } from '../../data/datasources/LeadsRemoteDataSource'
import { LeadRepositoryImpl } from '../../data/repositories/LeadRepositoryImpl'
import type { Lead, LeadTimelineEntry } from '../../domain/entities/Lead'
import { GetLeads } from '../../domain/usecases/GetLeads'
import { GetLeadTimeline } from '../../domain/usecases/GetLeadTimeline'
import { AddTimelineEntry } from '../../domain/usecases/AddTimelineEntry'
import { UpdateLead } from '../../domain/usecases/UpdateLead'
import { UpdateLeadStatus } from '../../domain/usecases/UpdateLeadStatus'

interface LeadsState {
  leads: Lead[]
  timeline: LeadTimelineEntry[]
  loading: boolean
  error: string | null
  loadTimeline: (leadId: string) => Promise<void>
  updateLeadStatus: (leadId: string, status: Lead['status']) => Promise<void>
  updateLeadLocally: (leadId: string, patch: Partial<Lead>) => Promise<void>
  addTimelineEntry: (
    leadId: string,
    entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>,
  ) => Promise<void>
}

export const useLeadsState = (): LeadsState => {
  const repository = useMemo(() => {
    const dataSource = new LeadsRemoteDataSource()
    return new LeadRepositoryImpl(dataSource)
  }, [])

  const getLeadsUseCase = useMemo(() => new GetLeads(repository), [repository])
  const getLeadTimelineUseCase = useMemo(
    () => new GetLeadTimeline(repository),
    [repository],
  )
  const updateLeadStatusUseCase = useMemo(
    () => new UpdateLeadStatus(repository),
    [repository],
  )
  const updateLeadUseCase = useMemo(() => new UpdateLead(repository), [repository])
  const addTimelineEntryUseCase = useMemo(
    () => new AddTimelineEntry(repository),
    [repository],
  )

  const [leads, setLeads] = useState<Lead[]>([])
  const [timeline, setTimeline] = useState<LeadTimelineEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const load = async () => {
      try {
        const value = await getLeadsUseCase.execute()
        if (!isMounted) {
          return
        }
        setLeads(value)
      } catch {
        if (isMounted) {
          setError('Could not load leads.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => {
      isMounted = false
    }
  }, [getLeadsUseCase])

  const loadTimeline = useCallback(
    async (leadId: string) => {
      try {
        const entries = await getLeadTimelineUseCase.execute(leadId)
        setTimeline(entries)
      } catch {
        setTimeline([])
      }
    },
    [getLeadTimelineUseCase],
  )

  const updateLeadStatus = useCallback(
    async (leadId: string, status: Lead['status']) => {
      setLeads((current) =>
        current.map((lead) => (lead.id === leadId ? { ...lead, status } : lead)),
      )
      await updateLeadStatusUseCase.execute(leadId, status)
    },
    [updateLeadStatusUseCase],
  )

  const updateLeadLocally = useCallback(
    async (leadId: string, patch: Partial<Lead>) => {
      const lead = leads.find((item) => item.id === leadId)
      if (!lead) {
        return
      }
      const updated = { ...lead, ...patch }
      setLeads((current) =>
        current.map((item) => (item.id === leadId ? updated : item)),
      )
      await updateLeadUseCase.execute({
        id: leadId,
        companyName: updated.companyName,
        industry: updated.industry,
        phone: updated.phone,
        address: updated.address,
        contactPerson: updated.contactPerson,
        leadSource: updated.leadSource,
        expectedValue: updated.expectedValue,
        potential: updated.potential,
        priority: updated.priority,
        tags: updated.tags,
        firstFollowUpDate: updated.followUpDueDate,
        notes: updated.notes,
      })
    },
    [leads, updateLeadUseCase],
  )

  const addTimelineEntry = useCallback(
    async (leadId: string, entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>) => {
      const created = await addTimelineEntryUseCase.execute(leadId, entry)
      setTimeline((current) => [created, ...current])
    },
    [addTimelineEntryUseCase],
  )

  return {
    leads,
    timeline,
    loading,
    error,
    loadTimeline,
    updateLeadStatus,
    updateLeadLocally,
    addTimelineEntry,
  }
}
