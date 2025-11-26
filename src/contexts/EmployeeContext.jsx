import React, { createContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState(() => {
    const storedEmployees = localStorage.getItem('employees');
    return storedEmployees ? JSON.parse(storedEmployees) : [];
  });

  // Save employees to localStorage whenever they change
  const saveEmployeesToStorage = (data) => {
    localStorage.setItem('employees', JSON.stringify(data));
  };

  const addEmployee = (employeeData) => {
    const newEmployee = {
      id: uuidv4(),
      ...employeeData,
      createdAt: new Date().toISOString(),
    };
    const updatedEmployees = [...employees, newEmployee];
    setEmployees(updatedEmployees);
    saveEmployeesToStorage(updatedEmployees);
    return newEmployee;
  };

  const updateEmployee = (id, updatedData) => {
    const updatedEmployees = employees.map((emp) =>
      emp.id === id ? { ...emp, ...updatedData, updatedAt: new Date().toISOString() } : emp
    );
    setEmployees(updatedEmployees);
    saveEmployeesToStorage(updatedEmployees);
  };

  const deleteEmployee = (id) => {
    const updatedEmployees = employees.filter((emp) => emp.id !== id);
    setEmployees(updatedEmployees);
    saveEmployeesToStorage(updatedEmployees);
  };

  const getEmployeeById = (id) => {
    return employees.find((emp) => emp.id === id);
  };

  const getEmployees = () => {
    return employees;
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        getEmployeeById,
        getEmployees,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export { EmployeeContext };
