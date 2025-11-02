import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Train, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Navbar: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <Train className="h-8 w-8" />
            <span className="font-bold text-xl">Railway Booking</span>
          </Link>

          <div className="flex items-center space-x-6">
            {isAdmin ? (
              <>
                <Link to="/admin" className="hover:text-blue-200 transition">
                  Dashboard
                </Link>
                <Link to="/admin/bookings" className="hover:text-blue-200 transition">
                  All Bookings
                </Link>
                <Link to="/admin/reports" className="hover:text-blue-200 transition">
                  Reports
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className="hover:text-blue-200 transition">
                  Home
                </Link>
                <Link to="/search" className="hover:text-blue-200 transition">
                  Search Trains
                </Link>
                <Link to="/bookings" className="hover:text-blue-200 transition">
                  My Bookings
                </Link>
              </>
            )}

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span className="text-sm">{user?.full_name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 bg-blue-800 hover:bg-blue-900 px-4 py-2 rounded-lg transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
