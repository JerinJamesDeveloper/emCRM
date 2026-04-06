import { Card } from '../../../../shared/ui/Card'

interface SummaryStatCardProps {
  label: string
  value: number
}

export const SummaryStatCard = ({ label, value }: SummaryStatCardProps) => (
  <Card className="stat-card">
    <p>{label}</p>
    <strong>{value}</strong>
  </Card>
)

