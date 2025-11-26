# Code Examples & Usage Patterns

This file provides real-world usage examples for the Employee Management System.

---

## 🔐 Authentication Examples

### Example 1: Login Component Implementation

```javascript
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      // Redirect based on role
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/employee/schedule');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="text-red-500">{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}
```

### Example 2: Check User Role

```javascript
import { useAuth } from '../contexts/AuthContext';

function UserInfo() {
  const { user } = useAuth();
  
  if (!user) return <div>Not logged in</div>;
  
  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      {user.role === 'admin' && <p>You have admin privileges</p>}
      {user.role === 'employee' && <p>You are an employee</p>}
    </div>
  );
}
```

### Example 3: Logout and Redirect

```javascript
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

---

## 👥 Employee Management Examples

### Example 4: Add Employee

```javascript
import { useEmployees } from '../contexts/useEmployees';

function AddEmployeeForm() {
  const { addEmployee } = useEmployees();
  const [formData, setFormData] = useState({
    name: '',
    role: 'Full-time',
    department: '',
    contact: { email: '', phone: '' },
    availability: [
      { day: 'Monday', start: '09:00', end: '17:00' },
      { day: 'Tuesday', start: '09:00', end: '17:00' },
      { day: 'Wednesday', start: '09:00', end: '17:00' },
      { day: 'Thursday', start: '09:00', end: '17:00' },
      { day: 'Friday', start: '09:00', end: '17:00' },
    ]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEmployee = addEmployee(formData);
    console.log('Created employee:', newEmployee.id);
    // Reset form or navigate
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={formData.name} 
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        placeholder="Employee name"
      />
      <button type="submit">Add Employee</button>
    </form>
  );
}
```

### Example 5: Display Employee List

```javascript
import { useEmployees } from '../contexts/useEmployees';
import { useNavigate } from 'react-router-dom';

function EmployeesList() {
  const { employees, deleteEmployee } = useEmployees();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Employees ({employees.length})</h2>
      {employees.length === 0 ? (
        <p>No employees yet</p>
      ) : (
        <ul>
          {employees.map((emp) => (
            <li key={emp.id}>
              <span>{emp.name}</span>
              <span>{emp.department}</span>
              <button onClick={() => navigate(`/admin/employees/${emp.id}`)}>
                View
              </button>
              <button onClick={() => deleteEmployee(emp.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

### Example 6: Update Employee

```javascript
import { useEmployees } from '../contexts/useEmployees';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

function EditEmployee() {
  const { id } = useParams();
  const { getEmployeeById, updateEmployee } = useEmployees();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const emp = getEmployeeById(id);
    if (emp) setEmployee(emp);
  }, [id]);

  if (!employee) return <div>Loading...</div>;

  const handleSave = (updatedData) => {
    updateEmployee(id, updatedData);
    console.log('Employee updated');
  };

  return (
    <div>
      <h2>Edit {employee.name}</h2>
      <button onClick={() => handleSave({ department: 'Finance' })}>
        Change to Finance
      </button>
    </div>
  );
}
```

### Example 7: View Employee Details

```javascript
function EmployeeDetail({ employeeId }) {
  const { getEmployeeById } = useEmployees();
  const employee = getEmployeeById(employeeId);

  if (!employee) return <div>Employee not found</div>;

  return (
    <div>
      <h1>{employee.name}</h1>
      <p>Department: {employee.department}</p>
      <p>Role: {employee.role}</p>
      <p>Email: {employee.contact.email}</p>
      <p>Phone: {employee.contact.phone}</p>
      
      <h3>Weekly Availability</h3>
      <ul>
        {employee.availability.map((avail) => (
          <li key={avail.day}>
            {avail.day}: {avail.start} - {avail.end}
          </li>
        ))}
      </ul>

      {employee.profilePhoto && (
        <img 
          src={employee.profilePhoto} 
          alt={employee.name}
          style={{ width: '100px', borderRadius: '50%' }}
        />
      )}
    </div>
  );
}
```

---

## 🛣️ Routing Examples

### Example 8: Protected Admin Route

```javascript
import { Route } from 'react-router-dom';
import AdminRoute from '../components/AdminRoute';
import EmployeeList from '../pages/admin/EmployeeList';

// In App.jsx
<Route
  path="/admin/employees"
  element={
    <AdminRoute>
      <EmployeeList />
    </AdminRoute>
  }
/>

// User trying to access this without admin role
// will be redirected to /employee/schedule
```

### Example 9: Protected Private Route

```javascript
import { Route } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute';
import EmployeeSchedule from '../pages/employee/EmployeeSchedule';

// In App.jsx
<Route
  path="/employee/schedule"
  element={
    <PrivateRoute>
      <EmployeeSchedule />
    </PrivateRoute>
  }
/>

// Unauthenticated user will be redirected to /login
```

### Example 10: Programmatic Navigation

```javascript
import { useNavigate } from 'react-router-dom';

function SaveAndRedirect() {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();

  const handleAddEmployee = (empData) => {
    const newEmp = addEmployee(empData);
    // Redirect to employee detail page after adding
    navigate(`/admin/employees/${newEmp.id}`);
  };

  return <button onClick={() => handleAddEmployee({...})}>Add & View</button>;
}
```

---

## 📋 Form Handling Examples

### Example 11: Employee Form with Availability

```javascript
function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    availability: [
      { day: 'Monday', start: '09:00', end: '17:00' },
      { day: 'Tuesday', start: '09:00', end: '17:00' },
      { day: 'Wednesday', start: '09:00', end: '17:00' },
      { day: 'Thursday', start: '09:00', end: '17:00' },
      { day: 'Friday', start: '09:00', end: '17:00' },
    ]
  });

  const handleAvailabilityChange = (dayIndex, field, value) => {
    setFormData(prev => ({
      ...prev,
      availability: prev.availability.map((avail, i) =>
        i === dayIndex ? { ...avail, [field]: value } : avail
      )
    }));
  };

  return (
    <div>
      <input 
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />

      <div className="availability-grid">
        {formData.availability.map((avail, index) => (
          <div key={avail.day}>
            <label>{avail.day}</label>
            <input 
              type="time"
              value={avail.start}
              onChange={(e) => handleAvailabilityChange(index, 'start', e.target.value)}
            />
            <input 
              type="time"
              value={avail.end}
              onChange={(e) => handleAvailabilityChange(index, 'end', e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Example 12: Photo Upload Handling

```javascript
function PhotoUpload() {
  const [photo, setPhoto] = useState('');

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      {photo && (
        <img src={photo} alt="Preview" style={{ width: '100px' }} />
      )}
      <input type="file" accept="image/*" onChange={handlePhotoChange} />
    </div>
  );
}
```

---

## 🎨 Component Patterns

### Example 13: Loading State Component

```javascript
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p className="ml-4">Loading...</p>
    </div>
  );
}

// Usage in PrivateRoute
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" />;
  
  return children;
}
```

### Example 14: Error Boundary (Best Practice)

```javascript
function ErrorDisplay({ error, onRetry }) {
  return (
    <div className="bg-red-50 p-4 rounded-md">
      <p className="text-red-800">{error}</p>
      <button 
        onClick={onRetry}
        className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
      >
        Retry
      </button>
    </div>
  );
}
```

### Example 15: Confirmation Dialog

```javascript
function ConfirmDelete({ item, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg">
        <p>Are you sure you want to delete {item.name}?</p>
        <div className="mt-4 flex gap-2">
          <button 
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Delete
          </button>
          <button 
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// Usage
const handleDelete = (id) => {
  if (window.confirm('Are you sure?')) {
    deleteEmployee(id);
  }
};
```

---

## 🧪 Testing Scenarios

### Example 16: Test Complete User Flow

```javascript
// This is a mental model for testing

// 1. User visits app
// → Redirected to /login (unauthenticated)

// 2. User signs up
const newUser = await signup('test@test.com', 'pass123', 'John', 'admin');
// → User now has role: 'admin'

// 3. User navigates to admin dashboard
// → Allowed (has admin role)

// 4. User adds employees
const emp1 = addEmployee({ name: 'Alice', ... });
const emp2 = addEmployee({ name: 'Bob', ... });

// 5. User edits employee
updateEmployee(emp1.id, { department: 'IT' });

// 6. User views employees
const all = getEmployees(); // [emp1, emp2]

// 7. User logs out
logout();
// → Redirected to /login

// 8. Different user logs in
const empUser = await login('emp@test.com', 'pass123');
// → User has role: 'employee'

// 9. Employee can't access /admin/employees
// → Redirected to /employee/schedule

// 10. Employee can view schedule
// → Shows their personal schedule
```

---

## 💡 Pro Tips & Best Practices

### Tip 1: Always Check Loading State
```javascript
const { user, loading } = useAuth();

if (loading) return <LoadingSpinner />;
if (!user) return <LoginForm />;

return <Dashboard user={user} />;
```

### Tip 2: Validate Before Saving
```javascript
const handleSave = (data) => {
  if (!data.name || !data.department) {
    setError('All fields required');
    return;
  }
  addEmployee(data);
};
```

### Tip 3: Use Optimistic Updates
```javascript
// Show success immediately, but handle errors
const handleDelete = (id) => {
  const backup = employees.find(e => e.id === id);
  deleteEmployee(id); // Update immediately
  
  // If server call fails, restore
  // (In production with API)
};
```

### Tip 4: Reuse Components
```javascript
// Use EmployeeForm for both add and edit
function AddPage() {
  return <EmployeeForm onSubmit={addEmployee} />;
}

function EditPage() {
  return <EmployeeForm 
    initialData={employee}
    onSubmit={(data) => updateEmployee(id, data)} 
  />;
}
```

---

## 🚀 Extending the Examples

### To Add More Features:

1. **Department Management**: Create DepartmentContext similar to EmployeeContext
2. **Leave Requests**: Add LeaveContext and LeaveRequestPage
3. **Attendance**: Create AttendanceContext to track attendance
4. **Reports**: Add ExportToCSV/PDF functions

---

**All examples work in the current implementation!**

For questions, refer to DEVELOPER_GUIDE.md or check the actual code files.

Happy coding! 🎉
