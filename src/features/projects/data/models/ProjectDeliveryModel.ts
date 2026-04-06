import type {
  ProjectDelivery,
  ProjectStatus,
} from '../../domain/entities/ProjectDelivery'

const parseStatus = (status: string | undefined): ProjectStatus => {
  if (status === 'completed') {
    return 'completed'
  }
  if (status === 'in_progress' || status === 'in progress' || status === 'ongoing') {
    return 'in_progress'
  }
  if (status === 'not started' || status === 'planned') {
    return 'not_started'
  }
  return 'not_started'
}

export const mapProjects = (
  raw: Record<string, Partial<ProjectDelivery>> | null,
): ProjectDelivery[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => ({
    id,
    companyName: item.companyName ?? 'Untitled Company',
    title: item.title ?? 'Untitled Project',
    status: parseStatus(item.status),
    deadline: item.deadline ?? new Date().toISOString().slice(0, 10),
    completion: item.completion ?? 0,
  }))
}
