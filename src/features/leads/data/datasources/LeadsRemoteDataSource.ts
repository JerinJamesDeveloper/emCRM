import {
  firebaseGet,
  firebasePost,
  firebasePut,
} from '../../../../core/network/firebaseHttpClient'
import type { Lead, LeadStatus, LeadTimelineEntry } from '../../domain/entities/Lead'
import { mapLead, mapTimeline } from '../models/LeadModel'

export class LeadsRemoteDataSource {
  async getLeads(): Promise<Lead[]> {
    const response = await firebaseGet<Record<string, Partial<Lead>>>('leads')
    if (!response) {
      return []
    }

    return Object.entries(response).map(([id, value]) => mapLead(id, value))
  }

  async getTimelineByLeadId(leadId: string): Promise<LeadTimelineEntry[]> {
    const response = await firebaseGet<Record<string, Partial<LeadTimelineEntry>>>(
      `leadTimelines/${leadId}`,
    )
    return mapTimeline(response)
  }

  async createLead(input: Omit<Lead, 'id'>): Promise<string | null> {
    const response = await firebasePost<Omit<Lead, 'id'>, { name: string }>('leads', input)
    return response?.name ?? null
  }

  async updateLeadStatus(leadId: string, status: LeadStatus): Promise<void> {
    const existingLead = await firebaseGet<Lead>(`leads/${leadId}`)
    if (!existingLead) {
      return
    }
    await firebasePut(`leads/${leadId}`, { ...existingLead, status })
  }

  async updateLead(lead: Lead): Promise<void> {
    await firebasePut(`leads/${lead.id}`, { ...lead })
  }

  async addTimelineEntry(
    leadId: string,
    entry: Omit<LeadTimelineEntry, 'id' | 'leadId'>,
  ): Promise<string | null> {
    const response = await firebasePost<Omit<LeadTimelineEntry, 'id' | 'leadId'>, { name: string }>(
      `leadTimelines/${leadId}`,
      entry,
    )
    return response?.name ?? null
  }
}
