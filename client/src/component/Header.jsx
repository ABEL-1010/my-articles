import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="p-4 flex items-center justify-between  shadow-md">
      {/* Left section: Logo + Navigation */}
      <div className="flex items-center gap-8">
        <h1 className="text-xl font-bold text-green">Article Writer</h1>
        <nav className="flex items-center gap-6 items-center">
          <Link to="/landing" className="hover:text-blue-900">Home</Link>
          <Link to="/dashboard" className="hover:text-blue-900">Dashboard</Link>
          <Link to="/categories" className="hover:text-blue-900">Categories</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
