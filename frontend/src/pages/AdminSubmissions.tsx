import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminService } from '../services/configurationService'

interface Configuration {
  id: string
  name: string
  status: string
  is_submitted: boolean
  submitted_at: string
  user_username: string
  user_email: string
  config_data: any
}

export default function AdminSubmissions() {
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState<Configuration[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadSubmissions()
  }, [])

  const loadSubmissions = async () => {
    try {
      const data = await adminService.listSubmissions()
      setSubmissions(data)
    } catch (err: any) {
      setError(err.message || 'Failed to load submissions')
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusChange = async (configId: string, newStatus: string) => {
    try {
      await adminService.updateStatus(configId, newStatus)
      setSubmissions(prev =>
        prev.map(s => s.id === configId ? { ...s, status: newStatus } : s)
      )
    } catch (err: any) {
      alert(err.message || 'Failed to update status')
    }
  }

  const handleOpenInBuilder = (configId: string) => {
    navigate(`/configurator?config=${configId}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-green-600'
      case 'reviewed':
        return 'bg-blue-600'
      case 'approved':
        return 'bg-purple-600'
      case 'feedback_required':
        return 'bg-yellow-600'
      case 'in_progress':
        return 'bg-orange-600'
      case 'done':
        return 'bg-emerald-600'
      default:
        return 'bg-gray-600'
    }
  }


  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Customer Submissions</h1>
          <button
            onClick={() => navigate('/configurator')}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            Back to Configurator
          </button>
        </div>

        {isLoading && (
          <p className="text-gray-400 text-center py-8">Loading submissions...</p>
        )}

        {error && (
          <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 mb-6">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {!isLoading && submissions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No submissions yet.</p>
          </div>
        )}

        {!isLoading && submissions.length > 0 && (
          <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-900/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Configuration</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Customer</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Submitted</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {submissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-gray-700/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold">{submission.name}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm">
                        <div className="font-medium">{submission.user_username}</div>
                        <div className="text-gray-400">{submission.user_email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-400">
                      {new Date(submission.submitted_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={submission.status}
                        onChange={(e) => handleStatusChange(submission.id, e.target.value)}
                        className={`px-3 py-1 rounded text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${getStatusColor(submission.status)}`}
                      >
                        <option value="submitted">Submitted</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="feedback_required">Feedback Required</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleOpenInBuilder(submission.id)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
                      >
                        Open in 3D Builder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
