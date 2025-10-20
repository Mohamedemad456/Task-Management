import { useEffect, useState } from 'react'

const StatsCards = ({ stats }) => {
  const [animatedStats, setAnimatedStats] = useState(stats)

  useEffect(() => {
    setAnimatedStats(stats)
  }, [stats])

  return (
    <div className="row mb-4">
      <div className="col-md-3 mb-3">
        <div className="stats-card">
          <div className="stats-number text-primary">
            {animatedStats.total}
          </div>
          <div className="text-muted">Total Tasks</div>
        </div>
      </div>
      <div className="col-md-3 mb-3">
        <div className="stats-card">
          <div className="stats-number text-warning">
            {animatedStats.pending}
          </div>
          <div className="text-muted">Pending</div>
        </div>
      </div>
      <div className="col-md-3 mb-3">
        <div className="stats-card">
          <div className="stats-number text-success">
            {animatedStats.completed}
          </div>
          <div className="text-muted">Completed</div>
        </div>
      </div>
      <div className="col-md-3 mb-3">
        <div className="stats-card">
          <div className="stats-number text-danger">
            {animatedStats.highPriority}
          </div>
          <div className="text-muted">High Priority</div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards
