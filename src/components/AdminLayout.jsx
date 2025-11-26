import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gray-900 text-white transition-all duration-300`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">EMS</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white"
          >
            ☰
          </button>
        </div>

        <nav className="mt-8">
          <div
            onClick={() => navigate('/admin/dashboard')}
            className="px-6 py-3 hover:bg-gray-800 cursor-pointer flex items-center"
          >
            <span className="text-xl">📊</span>
            {sidebarOpen && <span className="ml-4">Dashboard</span>}
          </div>
          <div
            onClick={() => navigate('/admin/employees')}
            className="px-6 py-3 hover:bg-gray-800 cursor-pointer flex items-center"
          >
            <span className="text-xl">👥</span>
            {sidebarOpen && <span className="ml-4">Employees</span>}
          </div>
          <div
            onClick={handleLogout}
            className="px-6 py-3 hover:bg-red-700 cursor-pointer flex items-center mt-auto"
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span className="ml-4">Logout</span>}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">{user?.name}</h2>
              <span className="text-sm text-gray-500">{user?.role}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-gray-100">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
