import { useProjectsState } from '../state/useProjectsState'

const statusLabel: Record<string, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  completed: 'Completed',
}

export const ProjectsPage = () => {
  const { projects, loading } = useProjectsState()

  if (loading) {
    return <section className="page">Loading projects...</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Projects</h2>
        <p>Track your work with clear status and deadline.</p>
      </header>
      <div className="projects-list">
        {projects.map((project) => (
          <article key={project.id} className="project-item card">
            <h3>{project.title}</h3>
            <p>{project.companyName}</p>
            <p>
              Status:{' '}
              <span className={`text-status ${project.status}`}>
                {statusLabel[project.status]}
              </span>
            </p>
            <p>Deadline: {project.deadline}</p>
            <button type="button" className="primary-btn wide-btn">
              Open Project
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
