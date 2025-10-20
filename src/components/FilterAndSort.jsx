import { useState } from 'react'

const FilterAndSort = ({ filters, setFilters, sortBy, setSortBy, sortOrder, setSortOrder, totalTasks, filteredCount }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  const handleSortChange = (field) => {
    if (sortBy === field) {
      // Toggle sort order if same field
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      // Set new sort field with default order
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const clearFilters = () => {
    setFilters({ priority: 'all', status: 'all' })
  }

  const hasActiveFilters = filters.priority !== 'all' || filters.status !== 'all'

  return (
    <div className="filter-sort-container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h5 className="mb-1">
            <i className="bi bi-funnel me-2"></i>
            Filter & Sort
          </h5>
          <small className="text-muted">
            Showing {filteredCount} of {totalTasks} tasks
          </small>
        </div>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <i className={`bi bi-chevron-${isExpanded ? 'up' : 'down'} me-1`}></i>
          {isExpanded ? 'Hide' : 'Show'} Controls
        </button>
      </div>

      {isExpanded && (
        <div className="filter-sort-controls">
          <div className="row">
            {/* Priority Filter */}
            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-flag me-1"></i>
                Priority
              </label>
              <select
                className="form-select"
                value={filters.priority}
                onChange={(e) => handleFilterChange('priority', e.target.value)}
              >
                <option value="all">All Priorities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-check-circle me-1"></i>
                Status
              </label>
              <select
                className="form-select"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Sort Options */}
            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-arrow-up-down me-1"></i>
                Sort By
              </label>
              <div className="d-flex gap-2">
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="createdAt">Created Date</option>
                  <option value="title">Title</option>
                  <option value="priority">Priority</option>
                </select>
                <button
                  className={`btn ${sortOrder === 'desc' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                  <i className={`bi bi-arrow-${sortOrder === 'asc' ? 'up' : 'down'}`}></i>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Sort Buttons */}
          <div className="row mb-3">
            <div className="col-12">
              <label className="form-label fw-semibold">
                <i className="bi bi-lightning me-1"></i>
                Quick Sort
              </label>
              <div className="d-flex flex-wrap gap-2">
                <button
                  className={`btn btn-sm ${sortBy === 'priority' && sortOrder === 'desc' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('priority')}
                >
                  <i className="bi bi-flag me-1"></i>
                  Priority (High to Low)
                </button>
                <button
                  className={`btn btn-sm ${sortBy === 'createdAt' && sortOrder === 'desc' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('createdAt')}
                >
                  <i className="bi bi-calendar me-1"></i>
                  Newest First
                </button>
                <button
                  className={`btn btn-sm ${sortBy === 'createdAt' && sortOrder === 'asc' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setSortBy('createdAt') || setSortOrder('asc')}
                >
                  <i className="bi bi-calendar me-1"></i>
                  Oldest First
                </button>
                <button
                  className={`btn btn-sm ${sortBy === 'title' && sortOrder === 'asc' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleSortChange('title')}
                >
                  <i className="bi bi-sort-alpha-down me-1"></i>
                  A-Z
                </button>
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <div className="row">
              <div className="col-12">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={clearFilters}
                >
                  <i className="bi bi-x-circle me-1"></i>
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FilterAndSort
