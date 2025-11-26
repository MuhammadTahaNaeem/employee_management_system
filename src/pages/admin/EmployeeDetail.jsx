import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEmployees } from '../../contexts/useEmployees';
import AdminLayout from '../../components/AdminLayout';

const EmployeeDetail = () => {
  const { id } = useParams();
  const { getEmployeeById } = useEmployees();
  const navigate = useNavigate();
  const employee = getEmployeeById(id);

  if (!employee) {
    return (
      <AdminLayout>
        <div className="py-6 max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">Employee not found</h2>
            <button
              onClick={() => navigate('/admin/employees')}
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              Back to Employees
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
          <button
            onClick={() => navigate('/admin/employees')}
            className="mb-4 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Employees
          </button>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-5 sm:px-6">
              <div className="flex items-center">
                {employee.profilePhoto && (
                  <img
                    src={employee.profilePhoto}
                    alt={employee.name}
                    className="h-24 w-24 rounded-full object-cover mr-6"
                  />
                )}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{employee.name}</h1>
                  <p className="text-gray-600">{employee.department}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
              <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Role</dt>
                  <dd className="mt-1 text-sm text-gray-900">{employee.role}</dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Department</dt>
                  <dd className="mt-1 text-sm text-gray-900">{employee.department}</dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Email</dt>
                  <dd className="mt-1 text-sm text-gray-900">{employee.contact?.email || 'N/A'}</dd>
                </div>

                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">Phone</dt>
                  <dd className="mt-1 text-sm text-gray-900">{employee.contact?.phone || 'N/A'}</dd>
                </div>
              </dl>
            </div>

            {employee.availability && employee.availability.length > 0 && (
              <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Weekly Availability</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {employee.availability.map((avail, index) => (
                    <div key={index} className="bg-gray-50 px-4 py-3 rounded">
                      <p className="font-medium text-gray-900">{avail.day}</p>
                      <p className="text-sm text-gray-600">
                        {avail.start} - {avail.end}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-200 px-4 py-5 sm:px-6 bg-gray-50 flex gap-3">
              <button
                onClick={() => navigate(`/admin/employees/${id}/edit`)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Edit Employee
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default EmployeeDetail;
