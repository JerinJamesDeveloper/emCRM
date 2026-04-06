export type ProjectStatus = 'not_started' | 'in_progress' | 'completed'

export interface ProjectDelivery {
  id: string
  companyName: string
  title: string
  status: ProjectStatus
  deadline: string
  completion: number
}
