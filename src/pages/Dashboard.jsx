import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DollarSign, FileText, CheckSquare, TrendingUp, TrendingDown, Plus } from 'lucide-react'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalExpenses: 0,
    totalNotes: 0,
    totalTasks: 0,
    completedTasks: 0,
    monthlyExpenses: 0,
    lastMonthExpenses: 0
  })

  // Mock data - in a real app, this would come from your backend
  useEffect(() => {
    setStats({
      totalExpenses: 1250.75,
      totalNotes: 8,
      totalTasks: 12,
      completedTasks: 7,
      monthlyExpenses: 450.25,
      lastMonthExpenses: 380.50
    })
  }, [])

  const expenseChange = stats.monthlyExpenses - stats.lastMonthExpenses
  const expenseChangePercent = ((expenseChange / stats.lastMonthExpenses) * 100).toFixed(1)

  const cards = [
    {
      title: 'Total Expenses',
      value: `$${stats.totalExpenses.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: expenseChange > 0 ? `+${expenseChangePercent}%` : `${expenseChangePercent}%`,
      changeType: expenseChange > 0 ? 'increase' : 'decrease'
    },
    {
      title: 'Total Notes',
      value: stats.totalNotes,
      icon: FileText,
      color: 'bg-blue-500',
      change: '+2 this week',
      changeType: 'neutral'
    },
    {
      title: 'Active Tasks',
      value: `${stats.completedTasks}/${stats.totalTasks}`,
      icon: CheckSquare,
      color: 'bg-purple-500',
      change: `${Math.round((stats.completedTasks / stats.totalTasks) * 100)}% complete`,
      changeType: 'neutral'
    }
  ]

  const quickActions = [
    {
      title: 'Add Expense',
      description: 'Record a new expense',
      icon: DollarSign,
      href: '/expenses?action=add',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Create Note',
      description: 'Write a new note',
      icon: FileText,
      href: '/notes?action=add',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Add Task',
      description: 'Create a new todo item',
      icon: CheckSquare,
      href: '/todo?action=add',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's an overview of your app.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{card.value}</p>
              </div>
              <div className={`p-3 rounded-full ${card.color}`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {card.changeType === 'increase' ? (
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              ) : card.changeType === 'decrease' ? (
                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
              ) : null}
              <span className={`text-sm ${
                card.changeType === 'increase' ? 'text-green-600 dark:text-green-400' :
                card.changeType === 'decrease' ? 'text-red-600 dark:text-red-400' :
                'text-gray-600 dark:text-gray-400'
              }`}>
                {card.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.href}
              className={`${action.color} text-white p-4 rounded-lg transition-all duration-200 hover:shadow-lg`}
            >
              <div className="flex items-center space-x-3">
                <action.icon className="h-6 w-6" />
                <div>
                  <h3 className="font-medium">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Added new expense: Coffee - $4.50</span>
            <span className="text-xs text-gray-500 dark:text-gray-500 ml-auto">2 hours ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Created new note: Meeting Notes</span>
            <span className="text-xs text-gray-500 dark:text-gray-500 ml-auto">1 day ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Completed task: Review project proposal</span>
            <span className="text-xs text-gray-500 dark:text-gray-500 ml-auto">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
