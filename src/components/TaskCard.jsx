import { useState } from 'react'

const TaskCard = ({ task, index, onToggle, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
  }

  const escapeHtml = (text) => {
    if (!text) return 'No description'
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }

  return (
    <div 
      className={`task-card ${task.completed ? 'completed' : 'pending'} fade-in`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-1 col-md-1">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task._id)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-6">
            <h5 className={`card-title task-title mb-2 ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}>
              {task.title}
            </h5>
            {task.description && (
              <p className="card-text text-muted mb-2">
                {task.description}
              </p>
            )}
            <small className="text-muted">
              <i className="bi bi-calendar me-1"></i>
              Created: {formatDate(task.createdAt)}
              {task.updatedAt !== task.createdAt && (
                <span className="ms-3">
                  <i className="bi bi-arrow-clockwise me-1"></i>
                  Updated: {formatDate(task.updatedAt)}
                </span>
              )}
            </small>
          </div>
          <div className="col-6 col-md-2 col-lg-2 text-center text-md-start">
            <span className={`task-priority priority-${task.priority}`}>
              {task.priority}
            </span>
          </div>
          <div className="col-6 col-md-3 col-lg-3">
            <div className={`task-actions d-flex justify-content-end ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => onToggle(task._id)}
                title={task.completed ? 'Mark as Pending' : 'Mark as Complete'}
              >
                <i className={`bi ${task.completed ? 'bi-arrow-counterclockwise' : 'bi-check-lg'}`}></i>
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(task._id)}
                title="Delete Task"
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskCard
