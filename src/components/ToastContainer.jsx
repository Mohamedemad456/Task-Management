import { useEffect } from 'react'

const ToastContainer = ({ toasts, onRemove }) => {
  const getToastIcon = (type) => {
    const icons = {
      success: 'check-circle',
      error: 'exclamation-triangle',
      warning: 'exclamation-circle',
      info: 'info-circle'
    }
    return icons[type] || 'info-circle'
  }

  const getBgClass = (type) => {
    const classes = {
      success: 'bg-success',
      error: 'bg-danger',
      warning: 'bg-warning',
      info: 'bg-primary'
    }
    return classes[type] || 'bg-primary'
  }

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`toast ${getBgClass(toast.type)} text-white show`}
          role="alert"
          style={{ animation: 'slideInRight 0.3s ease-out' }}
        >
          <div className="toast-body d-flex align-items-center">
            <i className={`bi bi-${getToastIcon(toast.type)} me-2`}></i>
            {toast.message}
            <button
              type="button"
              className="btn-close btn-close-white ms-auto"
              onClick={() => onRemove(toast.id)}
              aria-label="Close"
            ></button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ToastContainer
