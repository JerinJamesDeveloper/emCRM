export type TaskType = 'call' | 'meeting' | 'delivery'

export interface TaskItem {
  id: string
  title: string
  owner: string
  dueDate: string
  type: TaskType
  completed: boolean
}

