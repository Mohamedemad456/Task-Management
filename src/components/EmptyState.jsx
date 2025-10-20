const EmptyState = ({ show }) => {
  if (!show) return null

  return (
    <div className="empty-state">
      <i className="bi bi-inbox"></i>
      <h4>No tasks yet!</h4>
      <p>Add your first task to get started with TaskFlow.</p>
    </div>
  )
}

export default EmptyState
