import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckSquare, Square, Plus, Edit, Trash2, Calendar, Tag, X, Filter } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

const TodoList = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [tasks, setTasks] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all') // all, active, completed
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: ''
  })

  const { user } = useAuth()
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await api.getTasks()
        setTasks(data)
      } catch (err) {
        console.error('Failed to load tasks', err)
      }
    }
    if (user?._id) fetchTasks()
  }, [user])

  // Check if we should show add form from URL params
  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setShowAddForm(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  const categories = [
    'Work',
    'Personal',
    'Health',
    'Learning',
    'Shopping',
    'Other'
  ]

  const priorities = [
    { value: 'low', label: 'Low', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingTask) {
        const updated = await api.updateTask(editingTask._id, formData)
        setTasks(tasks.map(t => t._id === editingTask._id ? updated : t))
        setEditingTask(null)
      } else {
        const created = await api.createTask(formData)
        setTasks([created, ...tasks])
      }
    } catch (err) {
      console.error('Failed to save task', err)
      alert('Failed to save task. Please try again.')
      return
    }
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      category: ''
    })
    setShowAddForm(false)
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate,
      category: task.category
    })
    setShowAddForm(true)
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteTask(id)
      setTasks(tasks.filter(task => (task._id || task.id) !== id))
    } catch (err) {
      console.error('Failed to delete task', err)
      alert('Failed to delete task. Please try again.')
    }
  }

  const toggleComplete = async (id) => {
    try {
      const updated = await api.toggleTaskCompletion(id)
      setTasks(tasks.map(task => (task._id || task.id) === id ? updated : task))
    } catch (err) {
      console.error('Failed to toggle task', err)
      alert('Failed to update task. Please try again.')
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const completedTasks = tasks.filter(task => task.completed).length
  const totalTasks = tasks.length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const getPriorityColor = (priority) => {
    const priorityObj = priorities.find(p => p.value === priority)
    return priorityObj ? priorityObj.color : priorities[1].color
  }

  const getPriorityLabel = (priority) => {
    const priorityObj = priorities.find(p => p.value === priority)
    return priorityObj ? priorityObj.label : 'Medium'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const isOverdue = (dueDate) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString()
  }

  return (
    <div className="space-y-6 container-app">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Todo List</h1>
          <p className="text-gray-600 dark:text-gray-400">Organize your tasks and track your progress</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200"
        >
          <Plus className="h-5 w-5" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tasks</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalTasks}</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
              <CheckSquare className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">{completedTasks}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <CheckSquare className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-body">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{completionRate}%</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <div className="w-8 h-8 border-4 border-blue-600 dark:border-blue-400 rounded-full"></div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="card">
        <div className="card-body">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filter:</span>
          <div className="flex space-x-2">
            {['all', 'active', 'completed'].map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200 ${
                  filter === filterOption
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card">
          <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              {editingTask ? 'Edit Task' : 'Add New Task'}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false)
                setEditingTask(null)
                setFormData({
                  title: '',
                  description: '',
                  priority: 'medium',
                  dueDate: '',
                  category: ''
                })
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Task title"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-y"
                placeholder="Task description (optional)"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  required
                >
                  {priorities.map(priority => (
                    <option key={priority.value} value={priority.value}>{priority.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false)
                  setEditingTask(null)
                }}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                {editingTask ? 'Update Task' : 'Add Task'}
              </button>
            </div>
          </form>
          </div>
        </div>
      )}

      {/* Tasks List */}
      <div className="card">
        <div className="card-body border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {filter.charAt(0).toUpperCase() + filter.slice(1)} Tasks ({filteredTasks.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredTasks.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
              {filter === 'all' ? 'No tasks yet. Create your first task to get started!' :
               filter === 'active' ? 'No active tasks. Great job!' :
               'No completed tasks yet.'}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div key={task._id || task.id} className={`px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 ${
                task.completed ? 'opacity-75' : ''
              }`}>
                <div className="flex items-start space-x-4">
                  <button
                    onClick={() => toggleComplete(task._id || task.id)}
                    className="mt-1 text-purple-500 hover:text-purple-600 transition-colors duration-200"
                  >
                    {task.completed ? (
                      <CheckSquare className="h-5 w-5" />
                    ) : (
                      <Square className="h-5 w-5" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className={`text-lg font-medium ${
                          task.completed 
                            ? 'text-gray-500 dark:text-gray-400 line-through' 
                            : 'text-gray-900 dark:text-white'
                        }`}>
                          {task.title}
                        </h3>
                        
                        {task.description && (
                          <p className={`mt-1 ${
                            task.completed 
                              ? 'text-gray-400 dark:text-gray-500' 
                              : 'text-gray-600 dark:text-gray-300'
                          }`}>
                            {task.description}
                          </p>
                        )}
                        
                        <div className="flex items-center space-x-4 mt-3 text-sm">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
                            {getPriorityLabel(task.priority)}
                          </span>
                          
                          <span className="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                            <Tag className="h-4 w-4" />
                            <span>{task.category}</span>
                          </span>
                          
                          <span className={`flex items-center space-x-1 ${
                            isOverdue(task.dueDate) ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(task.dueDate)}</span>
                            {isOverdue(task.dueDate) && (
                              <span className="text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-0.5 rounded-full">
                                Overdue
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => handleEdit(task)}
                          className="text-blue-500 hover:text-blue-600 p-1"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(task._id || task.id)}
                          className="text-red-500 hover:text-red-600 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default TodoList
