import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'

const Dashboard = () => {
  const navigate = useNavigate()
  const { authUser, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome {authUser?.fullName}!
        </h1>
        <p className="text-gray-600 mb-6">Email: {authUser?.email}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h3 className="font-semibold text-blue-700 mb-2">Articles</h3>
            <p className="text-2xl font-bold">0</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <h3 className="font-semibold text-green-700 mb-2">Readers</h3>
            <p className="text-2xl font-bold">0</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h3 className="font-semibold text-purple-700 mb-2">Engagement</h3>
            <p className="text-2xl font-bold">0%</p>
          </div>
        </div>
        
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => navigate('/CreateArticle')}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Create New Article
          </button>
          
          <button
            onClick={logout}
            className="bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
        
        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Getting Started</h2>
          <ul className="space-y-3">
            <li className="flex items-center">
              <div className="bg-green-100 p-2 rounded-full mr-3">
                <span className="text-green-600">✓</span>
              </div>
              <p>Create your first article</p>
            </li>
            <li className="flex items-center">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <span className="text-blue-600">+</span>
              </div>
              <p>Explore categories</p>
            </li>
            <li className="flex items-center">
              <div className="bg-yellow-100 p-2 rounded-full mr-3">
                <span className="text-yellow-600">✎</span>
              </div>
              <p>Customize your profile</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard