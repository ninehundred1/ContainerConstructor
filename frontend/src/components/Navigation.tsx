import { Link } from 'react-router-dom'

export default function Navigation() {
  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-white">
              GH Containers
            </Link>
            <Link
              to="/configurator"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Configurator
            </Link>
            <Link
              to="/your-builds"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Your Builds
            </Link>
            <Link
              to="/admin/submissions"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Submissions
            </Link>
            <Link
              to="/admin/models"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Models
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
