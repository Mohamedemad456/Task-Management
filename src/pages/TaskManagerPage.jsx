import { useState, useEffect } from 'react'
import AddTaskForm from '../components/AddTaskForm'
import TaskCard from '../components/TaskCard'
import StatsCards from '../components/StatsCards'
import LoadingSpinner from '../components/LoadingSpinner'
import EmptyState from '../components/EmptyState'
import ToastContainer from '../components/ToastContainer'
import FilterAndSort from '../components/FilterAndSort'

const API_BASE_URL = 'https://crudcrud.com/api/dd0e2c0ca5f64e348890de46c18a2496/tasks'

const TaskManagerPage = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [toasts, setToasts] = useState([])
  
  // Filter and sort states
  const [filters, setFilters] = useState({
    priority: 'all', // 'all', 'high', 'medium', 'low'
    status: 'all'    // 'all', 'completed', 'pending'
  })
  const [sortBy, setSortBy] = useState('createdAt') // 'createdAt', 'title', 'priority'
  const [sortOrder, setSortOrder] = useState('desc') // 'asc', 'desc'

  useEffect(() => {
    loadTasks()
  }, [])

  // Dummy data for demonstration
  const getDummyTasks = () => [
    {
      _id: 'dummy-1',
      title: 'Complete project proposal',
      description: 'Write and finalize the project proposal for the new client. Include timeline, budget, and deliverables.',
      priority: 'high',
      completed: false,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-2',
      title: 'Review team performance',
      description: 'Analyze Q3 team performance metrics and prepare feedback for team members.',
      priority: 'medium',
      completed: true,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-3',
      title: 'Update website content',
      description: 'Refresh the homepage content and add new product descriptions.',
      priority: 'low',
      completed: false,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-4',
      title: 'Prepare quarterly report',
      description: 'Compile financial data and create comprehensive quarterly business report.',
      priority: 'high',
      completed: false,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-5',
      title: 'Schedule team meeting',
      description: 'Organize weekly team standup and prepare agenda for discussion.',
      priority: 'medium',
      completed: true,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-6',
      title: 'Research new technologies',
      description: 'Investigate emerging technologies that could benefit our development process.',
      priority: 'low',
      completed: false,
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-7',
      title: 'Client presentation prep',
      description: 'Prepare slides and demo materials for the upcoming client presentation.',
      priority: 'high',
      completed: false,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    {
      _id: 'dummy-8',
      title: 'Update documentation',
      description: 'Review and update API documentation for the latest features.',
      priority: 'medium',
      completed: true,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]

  const loadTasks = async () => {
    try {
      setLoading(true)
      const response = await fetch(API_BASE_URL)
      if (response.ok) {
        const tasksData = await response.json()
        // If no tasks from API, use dummy data
        if (tasksData.length === 0) {
          setTasks(getDummyTasks())
        } else {
          setTasks(tasksData)
        }
      } else {
        throw new Error('Failed to load tasks')
      }
    } catch (error) {
      console.error('Error loading tasks:', error)
      // Use dummy data when API fails
      setTasks(getDummyTasks())
      showToast('Using demo data - API connection failed', 'warning')
    } finally {
      setLoading(false)
    }
  }

  const addTask = async (taskData) => {
    const newTask = {
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTask)
      })

      if (response.ok) {
        const createdTask = await response.json()
        setTasks(prev => [...prev, createdTask])
        showToast('Task added successfully!', 'success')
        return true
      } else {
        throw new Error('Failed to add task')
      }
    } catch (error) {
      console.error('Error adding task:', error)
      showToast('Failed to add task', 'error')
      return false
    }
  }

  const toggleTask = async (taskId) => {
    const task = tasks.find(t => t._id === taskId)
    if (!task) return

    // Only send the fields that need to be updated, excluding _id
    const updatedFields = {
      title: task.title,
      description: task.description,
      priority: task.priority,
      completed: !task.completed,
      createdAt: task.createdAt,
      updatedAt: new Date().toISOString()
    }

    try {
      const response = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFields)
      })

      if (response.ok) {
        setTasks(prev => prev.map(t => 
          t._id === taskId 
            ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
            : t
        ))
        showToast(`Task ${!task.completed ? 'completed' : 'marked as pending'}!`, 'success')
      } else {
        throw new Error('Failed to update task')
      }
    } catch (error) {
      console.error('Error updating task:', error)
      showToast('Failed to update task', 'error')
    }
  }

  const deleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return

    try {
      const response = await fetch(`${API_BASE_URL}/${taskId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setTasks(prev => prev.filter(t => t._id !== taskId))
        showToast('Task deleted successfully!', 'success')
      } else {
        throw new Error('Failed to delete task')
      }
    } catch (error) {
      console.error('Error deleting task:', error)
      showToast('Failed to delete task', 'error')
    }
  }

  const showToast = (message, type = 'info') => {
    const toastId = Date.now()
    const newToast = { id: toastId, message, type }
    setToasts(prev => [...prev, newToast])
    
    // Auto remove toast after 3 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== toastId))
    }, 3000)
  }

  const removeToast = (toastId) => {
    setToasts(prev => prev.filter(toast => toast.id !== toastId))
  }

  // Filter and sort tasks
  const getFilteredAndSortedTasks = () => {
    let filteredTasks = [...tasks]

    // Apply filters
    if (filters.priority !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.priority === filters.priority)
    }

    if (filters.status !== 'all') {
      const isCompleted = filters.status === 'completed'
      filteredTasks = filteredTasks.filter(task => task.completed === isCompleted)
    }

    // Apply sorting
    filteredTasks.sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case 'title':
          aValue = a.title.toLowerCase()
          bValue = b.title.toLowerCase()
          break
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          aValue = priorityOrder[a.priority] || 0
          bValue = priorityOrder[b.priority] || 0
          break
        case 'createdAt':
        default:
          aValue = new Date(a.createdAt)
          bValue = new Date(b.createdAt)
          break
      }

      if (sortBy === 'title') {
        // String comparison
        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
        return 0
      } else {
        // Numeric/Date comparison
        if (sortOrder === 'asc') {
          return aValue - bValue
        } else {
          return bValue - aValue
        }
      }
    })

    return filteredTasks
  }

  const filteredAndSortedTasks = getFilteredAndSortedTasks()

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
    highPriority: tasks.filter(t => t.priority === 'high' && !t.completed).length
  }

  return (
    <div className="task-manager-page">
      <div className="container py-4">
        {/* Page Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="page-header">
              <h1 className="page-title">
                <i className="bi bi-list-task me-3"></i>
                Task Manager
              </h1>
              <p className="page-subtitle">
                Organize your tasks, boost your productivity, and achieve your goals
              </p>
            </div>
          </div>
        </div>

        {/* Add Task Form */}
        <AddTaskForm onAddTask={addTask} />

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Filter and Sort Controls */}
        {!loading && tasks.length > 0 && (
          <div className="filter-sort-section">
            <FilterAndSort
              filters={filters}
              setFilters={setFilters}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              totalTasks={tasks.length}
              filteredCount={filteredAndSortedTasks.length}
            />
          </div>
        )}

        {/* Loading Spinner */}
        <LoadingSpinner loading={loading} />

        {/* Tasks Container */}
        {!loading && (
          <div id="tasksContainer">
            {filteredAndSortedTasks.map((task, index) => (
              <TaskCard
                key={task._id}
                task={task}
                index={index}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        <EmptyState show={!loading && tasks.length === 0} />

        {/* No Results State */}
        {!loading && tasks.length > 0 && filteredAndSortedTasks.length === 0 && (
          <div className="no-results-state text-center py-5">
            <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }}></i>
            <h4 className="mt-3 text-muted">No tasks match your filters</h4>
            <p className="text-muted">Try adjusting your filter criteria to see more tasks.</p>
            <button
              className="btn btn-primary"
              onClick={() => setFilters({ priority: 'all', status: 'all' })}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}

export default TaskManagerPage
