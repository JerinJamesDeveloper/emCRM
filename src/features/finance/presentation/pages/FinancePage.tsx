import { useMemo } from 'react'
import { useFinanceState } from '../state/useFinanceState'
import { PaymentStatusBadge } from '../widgets/PaymentStatusBadge'

export const FinancePage = () => {
  const { payments, loading } = useFinanceState()
  const totals = useMemo(
    () =>
      payments.reduce(
        (acc, item) => {
          acc.total += item.amount
          acc.pending += Math.max(item.amount - item.paidAmount, 0)
          if (item.status === 'overdue') {
            acc.overdue += Math.max(item.amount - item.paidAmount, 0)
          }
          return acc
        },
        { total: 0, pending: 0, overdue: 0 },
      ),
    [payments],
  )

  if (loading) {
    return <section className="page">Loading finance...</section>
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2>Finance</h2>
        <p>Track money in one screen.</p>
      </header>
      <div className="grid three">
        <article className="card finance-total">
          <h3>Total earned</h3>
          <strong>${totals.total.toLocaleString()}</strong>
        </article>
        <article className="card finance-pending">
          <h3>Pending</h3>
          <strong>${totals.pending.toLocaleString()}</strong>
        </article>
        <article className="card finance-overdue">
          <h3>Overdue</h3>
          <strong>${totals.overdue.toLocaleString()}</strong>
        </article>
      </div>

      <div className="finance-list">
        {payments.map((payment) => (
          <article key={payment.id} className="card finance-item">
            <h3>{payment.companyName}</h3>
            <p>Deal: {payment.dealName}</p>
            <p>Amount: ${payment.amount.toLocaleString()}</p>
            <p>
              {payment.paidAmount >= payment.amount ? 'Paid' : 'Pending'}: $
              {payment.paidAmount.toLocaleString()} / ${payment.amount.toLocaleString()}
            </p>
            <p>Due date: {payment.dueDate}</p>
            <div className="finance-item-footer">
              <PaymentStatusBadge status={payment.status} />
              <button type="button" className="primary-btn wide-btn">
                Open Client
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
