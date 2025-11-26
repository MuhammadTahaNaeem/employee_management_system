# Developer Guide - Context API & Architecture

## 📚 Architecture Overview

This application uses **Context API** for state management instead of Redux. It's simpler and perfect for this use case.

---

## 🔐 AuthContext

### Location: `src/contexts/AuthContext.jsx`

Manages all authentication logic and user state.

### Usage:

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, loading, signup, login, logout } = useAuth();
  
  // user: { uid, email, name, role } or null
  // loading: boolean (true while checking auth)
  // signup: async (email, password, name, role) => user
  // login: async (email, password) => user
  // logout: () => void
}
```

### Methods:

#### `login(email, password)`
- **Description**: Authenticate user with credentials
- **Parameters**:
  - `email`: string
  - `password`: string
- **Returns**: Promise<user>
- **Example**:
```javascript
const user = await login('admin@test.com', 'admin123');
console.log(user.role); // 'admin'
```

#### `signup(email, password, name, role)`
- **Description**: Create new user account
- **Parameters**:
  - `email`: string (unique)
  - `password`: string
  - `name`: string
  - `role`: 'admin' | 'employee'
- **Returns**: Promise<user>
- **Example**:
```javascript
const user = await signup('new@test.com', 'pass123', 'John', 'employee');
```

#### `logout()`
- **Description**: Clear user session
- **Parameters**: None
- **Returns**: void
- **Example**:
```javascript
logout();
// User redirected to login page
```

### Data Persistence:
- User data stored in `localStorage`
- Automatically loaded on app start
- Can survive page refresh

---

## 👥 EmployeeContext

### Location: `src/contexts/EmployeeContext.jsx` & `src/contexts/useEmployees.js`

Manages employee CRUD operations and data.

### Usage:

```javascript
import { useEmployees } from '../contexts/useEmployees';

function MyComponent() {
  const {
    employees,          // array of all employees
    addEmployee,        // function
    updateEmployee,     // function
    deleteEmployee,     // function
    getEmployeeById,    // function
    getEmployees        // function
  } = useEmployees();
}
```

### Methods:

#### `getEmployees()`
- **Description**: Get all employees
- **Returns**: Employee[]
- **Example**:
```javascript
const all = getEmployees();
console.log(all.length); // number of employees
```

#### `getEmployeeById(id)`
- **Description**: Get single employee by ID
- **Parameters**: `id` (string)
- **Returns**: Employee | undefined
- **Example**:
```javascript
const emp = getEmployeeById('emp123');
console.log(emp.name); // "John Doe"
```

#### `addEmployee(employeeData)`
- **Description**: Create new employee
- **Parameters**:
```javascript
{
  name: string,                    // required
  role: string,                    // 'Full-time', 'Part-time', 'Contractor'
  department: string,              // required
  profilePhoto: string,            // base64 or empty
  contact: {
    email: string,
    phone: string
  },
  availability: Array<{
    day: string,                   // 'Monday', 'Tuesday', etc
    start: string,                 // '09:00'
    end: string                    // '17:00'
  }>
}
```
- **Returns**: Employee (with generated id, createdAt)
- **Example**:
```javascript
const newEmp = addEmployee({
  name: 'Jane Smith',
  role: 'Full-time',
  department: 'HR',
  contact: { email: 'jane@company.com', phone: '555-1234' },
  availability: [
    { day: 'Monday', start: '09:00', end: '17:00' },
    // ...
  ]
});
console.log(newEmp.id); // auto-generated UUID
```

#### `updateEmployee(id, updatedData)`
- **Description**: Update employee information
- **Parameters**:
  - `id`: string
  - `updatedData`: Partial<Employee>
- **Returns**: void
- **Example**:
```javascript
updateEmployee('emp123', {
  department: 'Finance',
  role: 'Full-time'
});
```

#### `deleteEmployee(id)`
- **Description**: Remove employee from system
- **Parameters**: `id` (string)
- **Returns**: void
- **Example**:
```javascript
deleteEmployee('emp123');
```

### Data Persistence:
- Employee data stored in `localStorage`
- Automatically synced on every change
- Survives page refresh

---

## 🛣️ Route Protection

### PrivateRoute Component

**Location**: `src/components/PrivateRoute.jsx`

Protects routes that require authentication.

```javascript
<Route
  path="/admin/dashboard"
  element={
    <PrivateRoute>
      <AdminDashboard />
    </PrivateRoute>
  }
/>
```

**Behavior**:
- ✅ Authenticated users can access
- ❌ Unauthenticated users redirected to `/login`
- ⏳ Shows loading spinner while checking auth

### AdminRoute Component

**Location**: `src/components/AdminRoute.jsx`

Protects routes that require admin role.

```javascript
<Route
  path="/admin/employees"
  element={
    <AdminRoute>
      <EmployeeList />
    </AdminRoute>
  }
/>
```

**Behavior**:
- ✅ Admin users can access
- ❌ Non-admin users redirected to `/employee/schedule`
- ❌ Unauthenticated users redirected to `/login`

---

## 📱 Component Patterns

### Using Auth in Components:

```javascript
import { useAuth } from '../contexts/AuthContext';

function UserProfile() {
  const { user } = useAuth();
  
  if (!user) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>Role: {user.role}</p>
    </div>
  );
}
```

### Using Employees in Components:

```javascript
import { useEmployees } from '../contexts/useEmployees';

function EmployeeListDemo() {
  const { employees, addEmployee, deleteEmployee } = useEmployees();
  
  const handleAddEmp = () => {
    addEmployee({
      name: 'New Person',
      role: 'Full-time',
      department: 'IT',
      contact: { email: '', phone: '' },
      availability: [] // will be set in form
    });
  };
  
  return (
    <div>
      <button onClick={handleAddEmp}>Add</button>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.name}
            <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 🎯 Data Flow Diagram

```
┌─────────────┐
│   Login     │
│   Page      │
└──────┬──────┘
       │ clicks login
       ▼
┌────────────────────┐
│  useAuth()         │
│  .login(email,pwd) │
└──────┬─────────────┘
       │ calls
       ▼
┌──────────────────────────┐
│  AuthContext.login()     │
│  - validates user        │
│  - saves to localStorage │
│  - updates state         │
└──────┬───────────────────┘
       │ returns user
       ▼
┌──────────────────────┐
│  Update UI           │
│  Redirect to route   │
└──────────────────────┘
```

---

## 💾 localStorage Keys

The app uses these localStorage keys:

```javascript
{
  'user': JSON.stringify({uid, email, name, role}),
  'employees': JSON.stringify([...])
}
```

**Note**: In production, use a real database (Firebase, MongoDB, etc.)

---

## 🧪 Testing Common Scenarios

### Test Authentication:
```javascript
const { login, logout } = useAuth();

// Login as admin
await login('admin@test.com', 'admin123');

// Try admin-only page → should work
// Try employee-only page → should redirect

// Logout
logout();

// Try any protected page → should redirect to login
```

### Test Employee CRUD:
```javascript
const { addEmployee, updateEmployee, deleteEmployee, getEmployeeById } = useEmployees();

// Create
const emp = addEmployee({...});
const id = emp.id;

// Read
const fetched = getEmployeeById(id);
console.log(fetched.name); // should match

// Update
updateEmployee(id, { department: 'Finance' });
const updated = getEmployeeById(id);
console.log(updated.department); // 'Finance'

// Delete
deleteEmployee(id);
const deleted = getEmployeeById(id);
console.log(deleted); // undefined
```

---

## 🚀 Extending the App

### Add New User Role:

1. **Update AuthContext:**
```javascript
const mockUsers = {
  'manager@test.com': { 
    ..., 
    role: 'manager'  // new role
  }
};
```

2. **Create new route protection:**
```javascript
// src/components/ManagerRoute.jsx
const ManagerRoute = ({ children }) => {
  const { user } = useAuth();
  if (user?.role !== 'manager') return <Navigate to="/..." />;
  return children;
};
```

3. **Add routes:**
```javascript
<Route path="/manager/..." element={<ManagerRoute>...</ManagerRoute>} />
```

### Add New Employee Fields:

1. **Update AddEmployee form** to include new field
2. **Update EmployeeDetail** to display new field
3. **Data automatically persists** (no context changes needed)

---

## 📖 Best Practices

✅ Always use `useAuth()` and `useEmployees()` in components
✅ Check `loading` state before rendering auth-dependent UI
✅ Validate data before sending to context
✅ Use meaningful variable names
✅ Keep components focused on one responsibility
✅ Use ErrorBoundary for error handling (in production)

---

## 🔄 State Update Flow

```
User Action
    ↓
Component Event Handler
    ↓
Context Method (e.g., addEmployee)
    ↓
Update State
    ↓
Save to localStorage
    ↓
Component Re-renders
```

---

**Happy Coding! 🎉**
