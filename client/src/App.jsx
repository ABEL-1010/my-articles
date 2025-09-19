import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LogInPage';
import Dashboard from './pages/Dashboard';
import CreatingArticle from './pages/CreatingArticle';
import AuthProvider from '../context/AuthProvider';
import { useAuth } from '../context/useAuth';
import Header from './pages/Header';
import { Toaster } from 'react-hot-toast';

// Private Route Component
const PrivateRoute = ({ element }) => {
  const { authUser } = useAuth();
  return authUser ? element : <Navigate to="/" />;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Header /> {/* Header always visible */}
        
        <Routes>
          <Route path="/login" element={<LoginPage />} /> {/* Login is first page */}
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/landing" element={<PrivateRoute element={<LandingPage />} />} />
          <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
          <Route path="/CreateArticle" element={<PrivateRoute element={<CreatingArticle />} />} />
          <Route path="/categories" element={<PrivateRoute element={<div>Categories Page - Coming Soon</div>} />} />
          <Route path="/messages" element={<PrivateRoute element={<div>Messages Page - Coming Soon</div>} />} />
          <Route path="/fund" element={<PrivateRoute element={<div>Fund Page - Coming Soon</div>} />} />
        </Routes>

        <Toaster position="top-right" />
      </Router>
    </AuthProvider>
  );
};

export default App;
