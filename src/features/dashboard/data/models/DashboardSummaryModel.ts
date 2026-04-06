import type { DashboardSummary } from '../../domain/entities/DashboardSummary'

export const mapDashboardSummary = (
  input: Partial<DashboardSummary> | null,
): DashboardSummary => ({
  todaysFollowUps: input?.todaysFollowUps ?? 6,
  missedFollowUps: input?.missedFollowUps ?? 2,
  activeDeals: input?.activeDeals ?? 11,
  pendingPayments: input?.pendingPayments ?? 4,
})
