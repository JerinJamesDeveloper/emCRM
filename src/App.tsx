import { useState } from 'react'
import { clearSession, getSessionEmail, getSessionToken } from './core/auth/authSession'
import { LoginPage } from './features/auth/presentation/pages/LoginPage'
import { DashboardPage } from './features/dashboard/presentation/pages/DashboardPage'
import { FinancePage } from './features/finance/presentation/pages/FinancePage'
import { FollowUpsPage } from './features/followUps/presentation/pages/FollowUpsPage'
import { AddLeadPage } from './features/leads/presentation/pages/AddLeadPage'
import { EditLeadPage } from './features/leads/presentation/pages/EditLeadPage'
import { LeadDetailPage } from './features/leads/presentation/pages/LeadDetailPage'
import { LeadsPage } from './features/leads/presentation/pages/LeadsPage'
import { PipelinePage } from './features/pipeline/presentation/pages/PipelinePage'
import { ProjectsPage } from './features/projects/presentation/pages/ProjectsPage'
import { TasksPage } from './features/tasks/presentation/pages/TasksPage'

type AppScreen =
  | 'dashboard'
  | 'leads'
  | 'add-lead'
  | 'lead-detail'
  | 'edit-lead'
  | 'followUps'
  | 'pipeline'
  | 'projects'
  | 'finance'
  | 'tasks'

const menuItems: { key: Exclude<AppScreen, 'lead-detail' | 'add-lead' | 'edit-lead'>; label: string }[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'leads', label: 'Leads' },
  { key: 'followUps', label: 'Follow-ups' },
  { key: 'pipeline', label: 'Pipeline' },
  { key: 'projects', label: 'Projects' },
  { key: 'finance', label: 'Finance' },
  { key: 'tasks', label: 'Tasks' },
]

function App() {
  const [screen, setScreen] = useState<AppScreen>('dashboard')
  const [activeLeadId, setActiveLeadId] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getSessionToken()))
  const [loggedInEmail, setLoggedInEmail] = useState<string | null>(getSessionEmail())

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLoginSuccess={() => {
          setIsAuthenticated(true)
          setLoggedInEmail(getSessionEmail())
        }}
      />
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>emCRM</h1>
        <p>{loggedInEmail ?? 'MVP'}</p>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={screen === item.key ? 'active' : ''}
              onClick={() => setScreen(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => {
            clearSession()
            setIsAuthenticated(false)
            setLoggedInEmail(null)
            setScreen('dashboard')
          }}
        >
          Logout
        </button>
      </aside>
      <main className="content">
        {screen === 'dashboard' && <DashboardPage />}
        {screen === 'leads' && (
          <LeadsPage
            onOpenLead={(leadId) => {
              setActiveLeadId(leadId)
              setScreen('lead-detail')
            }}
            onAddLead={() => {
              setScreen('add-lead')
            }}
          />
        )}
        {screen === 'add-lead' && (
          <AddLeadPage
            onBack={() => setScreen('leads')}
            onSaved={(leadId) => {
              setActiveLeadId(leadId)
              setScreen('lead-detail')
            }}
          />
        )}
        {screen === 'lead-detail' && activeLeadId && (
          <LeadDetailPage
            leadId={activeLeadId}
            onBack={() => {
              setScreen('leads')
            }}
            onEditLead={(leadId) => {
              setActiveLeadId(leadId)
              setScreen('edit-lead')
            }}
          />
        )}
        {screen === 'edit-lead' && activeLeadId && (
          <EditLeadPage
            leadId={activeLeadId}
            onBack={() => setScreen('lead-detail')}
            onUpdated={(leadId) => {
              setActiveLeadId(leadId)
              setScreen('lead-detail')
            }}
          />
        )}
        {screen === 'followUps' && (
          <FollowUpsPage
            onOpenLead={(leadId) => {
              setActiveLeadId(leadId)
              setScreen('lead-detail')
            }}
          />
        )}
        {screen === 'pipeline' && <PipelinePage />}
        {screen === 'projects' && <ProjectsPage />}
        {screen === 'finance' && <FinancePage />}
        {screen === 'tasks' && <TasksPage />}
      </main>
    </div>
  )
}

export default App
