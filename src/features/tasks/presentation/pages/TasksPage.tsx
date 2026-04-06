import { useTasksState } from '../state/useTasksState'
import { TaskRow } from '../widgets/TaskRow'

export const TasksPage = () => {
  const { tasks, loading, toggleTask } = useTasksState()

  if (loading) {
    return <section className="page">Loading tasks...</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Tasks / To-Do</h2>
        <p>Daily calls, meetings, and delivery tasks.</p>
      </header>
      <article className="card">
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} />
          ))}
        </ul>
      </article>
    </section>
  )
}

