import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { EmployeeProvider } from './contexts/EmployeeContext';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeeList from './pages/admin/EmployeeList';
import AddEmployee from './pages/admin/AddEmployee';
import EmployeeDetail from './pages/admin/EmployeeDetail';
import EditEmployee from './pages/admin/EditEmployee';
import EmployeeSchedule from './pages/employee/EmployeeSchedule';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <EmployeeProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/employees"
              element={
                <AdminRoute>
                  <EmployeeList />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/employees/add"
              element={
                <AdminRoute>
                  <AddEmployee />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/employees/:id"
              element={
                <AdminRoute>
                  <EmployeeDetail />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/employees/:id/edit"
              element={
                <AdminRoute>
                  <EditEmployee />
                </AdminRoute>
              }
            />

            {/* Employee Routes */}
            <Route
              path="/employee/schedule"
              element={
                <PrivateRoute>
                  <EmployeeSchedule />
                </PrivateRoute>
              }
            />

            {/* Default Routes */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </EmployeeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
