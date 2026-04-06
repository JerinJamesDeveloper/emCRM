export type DealStage = 'prospect' | 'discussion' | 'negotiation' | 'closed'

export interface Deal {
  id: string
  companyName: string
  amount: number
  owner: string
  stage: DealStage
}
