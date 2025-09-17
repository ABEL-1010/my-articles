import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Link } from 'react-router-dom'
import SignUpPage from './pages/SignUpPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LogInPage'
import Dashboard from './pages/Dashboard'
import CreatingArticle from './pages/CreatingArticle'
import AuthProvider from '../context/AuthProvider'
import { useAuth } from '../context/useAuth' // Add this import
import { Toaster } from 'react-hot-toast'

// Create a separate Header component to use useAuth hook
const Header = () => {
  const { authUser, logout } = useAuth()

  return (
    <header className="p-4 flex items-center justify-between bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-800">Article Writer</h1>
      
      <div className="flex items-center">
        <nav className="ml-4">
          <Link to="/categories" className="hover:text-blue-900 mr-4">Categories</Link>
          <Link to="/messages" className="hover:text-blue-900 mr-4">Messages</Link>
        </nav>
      </div>
      
      <div className="flex items-center">
        <nav className="ml-4 flex items-center gap-4">
          <Link to="/" className="hover:text-blue-900">Home</Link>
          <Link to="/fund" className="hover:text-blue-900">Fund</Link>
          
          {authUser ? (
            <>
              <span className="text-gray-700">Welcome, {authUser.fullName}</span>
              <button 
                onClick={logout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div>
          <Header /> {/* Use the Header component */}
          
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/signup' element={<SignUpPage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/CreateArticle' element={<CreatingArticle />} />
            <Route path='/categories' element={<div>Categories Page - Coming Soon</div>} />
            <Route path='/messages' element={<div>Messages Page - Coming Soon</div>} />
            <Route path='/fund' element={<div>Fund Page - Coming Soon</div>} />
          </Routes>
          
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App