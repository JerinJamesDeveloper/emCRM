import type { TaskItem, TaskType } from '../../domain/entities/TaskItem'

const parseType = (type: string | undefined): TaskType => {
  if (type === 'meeting' || type === 'delivery') {
    return type
  }
  return 'call'
}

export const mapTasks = (raw: Record<string, Partial<TaskItem>> | null): TaskItem[] => {
  if (!raw) {
    return []
  }

  return Object.entries(raw).map(([id, item]) => ({
    id,
    title: item.title ?? 'Untitled task',
    owner: item.owner ?? 'Unassigned',
    dueDate: item.dueDate ?? new Date().toISOString().slice(0, 10),
    type: parseType(item.type),
    completed: item.completed ?? false,
  }))
}

