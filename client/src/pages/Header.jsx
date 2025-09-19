import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const Header = () => {
  const { authUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // redirect to login after logout
  }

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
          <Link to="/landing" className="hover:text-blue-900">Home</Link>
          <Link to="/fund" className="hover:text-blue-900">Fund</Link>
          
          {authUser ? (
            <>
              <span className="text-gray-700">Welcome, {authUser.fullName}</span>
              <button 
                onClick={handleLogout}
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
  );
}

export default Header;
