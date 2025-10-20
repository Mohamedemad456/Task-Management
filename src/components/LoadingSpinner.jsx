const LoadingSpinner = ({ loading }) => {
  if (!loading) return null

  return (
    <div className="loading-spinner">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading tasks...</p>
    </div>
  )
}

export default LoadingSpinner
