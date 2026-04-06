import { SummaryStatCard } from '../widgets/SummaryStatCard'
import { useDashboardState } from '../state/useDashboardState'

export const DashboardPage = () => {
  const { summary, loading, error } = useDashboardState()

  if (loading) {
    return <section className="page">Loading dashboard...</section>
  }

  if (error || !summary) {
    return <section className="page">{error ?? 'No dashboard data found.'}</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Dashboard</h2>
        <p>Today&apos;s status snapshot.</p>
      </header>
      <div className="grid four">
        <SummaryStatCard label="Today’s follow-ups" value={summary.todaysFollowUps} />
        <SummaryStatCard label="Missed follow-ups" value={summary.missedFollowUps} />
        <SummaryStatCard label="Active deals" value={summary.activeDeals} />
        <SummaryStatCard label="Pending payments" value={summary.pendingPayments} />
      </div>
    </section>
  )
}

