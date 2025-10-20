import { useState } from 'react'

const AddTaskForm = ({ onAddTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    priority: '',
    description: ''
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.priority) {
      return
    }

    setSubmitting(true)
    const success = await onAddTask(formData)
    
    if (success) {
      setFormData({
        title: '',
        priority: '',
        description: ''
      })
    }
    
    setSubmitting(false)
  }

  return (
    <div className="add-task-form">
      <h3 className="mb-4 text-center">
        <i className="bi bi-plus-circle me-2"></i>
        Add New Task
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="taskTitle" className="form-label fw-semibold">
              <i className="bi bi-pencil me-1"></i>
              Task Title
            </label>
            <input
              type="text"
              className="form-control"
              id="taskTitle"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title..."
              disabled={submitting}
            />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="taskPriority" className="form-label fw-semibold">
              <i className="bi bi-flag me-1"></i>
              Priority
            </label>
            <select
              className="form-select"
              id="taskPriority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
              disabled={submitting}
            >
              <option value="">Select Priority</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="taskDescription" className="form-label fw-semibold">
            <i className="bi bi-card-text me-1"></i>
            Description
          </label>
          <textarea
            className="form-control"
            id="taskDescription"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Enter task description..."
            disabled={submitting}
          />
        </div>
        <div className="text-center">
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={submitting || !formData.title.trim() || !formData.priority}
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Adding...
              </>
            ) : (
              <>
                <i className="bi bi-plus-lg me-2"></i>
                Add Task
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTaskForm
