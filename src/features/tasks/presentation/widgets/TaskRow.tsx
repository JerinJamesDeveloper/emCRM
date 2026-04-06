import type { TaskItem } from '../../domain/entities/TaskItem'

interface TaskRowProps {
  task: TaskItem
  onToggle: (taskId: string) => void
}

export const TaskRow = ({ task, onToggle }: TaskRowProps) => (
  <li className={task.completed ? 'done' : ''}>
    <label>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span>{task.title}</span>
    </label>
    <small>
      {task.type} - {task.owner} - {task.dueDate}
    </small>
  </li>
)

