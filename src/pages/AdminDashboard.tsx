import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { FileText, Users, BarChart3, Ticket } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            to="/admin/bookings"
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Ticket className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">All Bookings</h3>
            <p className="text-gray-600">View and manage all train bookings</p>
          </Link>

          <Link
            to="/admin/reports"
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Reports</h3>
            <p className="text-gray-600">View analytics and reports</p>
          </Link>

          <Link
            to="/admin/occupancy"
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Train Occupancy</h3>
            <p className="text-gray-600">View train occupancy reports</p>
          </Link>
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Stats</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-600">8</p>
              <p className="text-gray-700 mt-2">Total Trains</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600">-</p>
              <p className="text-gray-700 mt-2">Total Bookings</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <p className="text-3xl font-bold text-orange-600">-</p>
              <p className="text-gray-700 mt-2">Total Users</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
