import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployees } from '../../contexts/useEmployees';
import AdminLayout from '../../components/AdminLayout';

const EmployeeList = () => {
  const navigate = useNavigate();
  const { employees, deleteEmployee } = useEmployees();

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      deleteEmployee(id);
    }
  };

  return (
    <AdminLayout>
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Employees</h1>
            <button
              onClick={() => navigate('/admin/employees/add')}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              + Add Employee
            </button>
          </div>

          {employees.length === 0 ? (
            <div className="bg-white shadow rounded-lg p-6 text-center">
              <p className="text-gray-600 mb-4">No employees found.</p>
              <button
                onClick={() => navigate('/admin/employees/add')}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Add your first employee
              </button>
            </div>
          ) : (
            <div className="bg-white shadow overflow-hidden rounded-md">
              <ul className="divide-y divide-gray-200">
                {employees.map((employee) => (
                  <li key={employee.id}>
                    <div className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        {employee.profilePhoto && (
                          <img
                            src={employee.profilePhoto}
                            alt={employee.name}
                            className="h-12 w-12 rounded-full object-cover mr-4"
                          />
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-900">{employee.name}</p>
                          <p className="text-sm text-gray-500">
                            {employee.department} • {employee.role}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/admin/employees/${employee.id}`)}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                        >
                          View
                        </button>
                        <button
                          onClick={() => navigate(`/admin/employees/${employee.id}/edit`)}
                          className="inline-flex items-center px-3 py-1.5 border border-blue-300 text-xs font-medium rounded text-blue-700 bg-blue-50 hover:bg-blue-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(employee.id)}
                          className="inline-flex items-center px-3 py-1.5 border border-red-300 text-xs font-medium rounded text-red-700 bg-red-50 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default EmployeeList;
