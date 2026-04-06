interface ProgressBarProps {
  value: number
}

export const ProgressBar = ({ value }: ProgressBarProps) => (
  <div className="progress-track">
    <div className="progress-fill" style={{ width: `${Math.min(value, 100)}%` }} />
  </div>
)

