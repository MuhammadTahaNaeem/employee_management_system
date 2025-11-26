# Employee Management System

A modern, responsive Employee Management System built with React, Context API, React Router, and Tailwind CSS.

## Features

### 1. Authentication & User Roles
- ✅ Sign up page with role selection (Admin/Employee)
- ✅ Login page with credentials validation
- ✅ Logout functionality
- ✅ Mock database for users (localStorage-based)
- ✅ Two user roles:
  - **Admin**: Full access to employee management
  - **Employee**: Access to personal schedule only

### 2. Role-Based Routing
- ✅ PrivateRoute component for authenticated users
- ✅ AdminRoute component for admin-only pages
- ✅ Automatic redirection based on user role:
  - Admin → `/admin/dashboard`
  - Employee → `/employee/schedule`

### 3. Employee Management (Admin Only)
Admin users can:
- ✅ View all employees in a list
- ✅ Add new employees
- ✅ Edit employee information
- ✅ Delete employees
- ✅ View employee details
- ✅ Upload and manage profile photos
- ✅ Assign employee roles (Full-time, Part-time, Contractor)
- ✅ Assign departments
- ✅ Manage contact information
- ✅ Set weekly availability schedules

### 4. Employee Portal
Employees can:
- ✅ View their personal dashboard
- ✅ See their weekly schedule
- ✅ View profile information
- ✅ Check account status

## Project Structure

```
src/
├── components/
│   ├── AdminLayout.jsx          # Sidebar layout for admin pages
│   ├── AdminRoute.jsx            # Admin-only route protection
│   └── PrivateRoute.jsx          # Authenticated user route protection
├── contexts/
│   ├── AuthContext.jsx           # Authentication context and logic
│   ├── EmployeeContext.jsx       # Employee data management
│   └── useEmployees.js           # Custom hook for employee context
├── pages/
│   ├── Login.jsx                 # Login page
│   ├── Signup.jsx                # Sign up page
│   ├── admin/
│   │   ├── AdminDashboard.jsx    # Admin dashboard overview
│   │   ├── EmployeeList.jsx      # List all employees
│   │   ├── AddEmployee.jsx       # Add new employee form
│   │   ├── EditEmployee.jsx      # Edit employee form
│   │   └── EmployeeDetail.jsx    # View employee details
│   └── employee/
│       └── EmployeeSchedule.jsx  # Employee personal schedule
├── App.jsx                       # Main app with routing
├── main.jsx                      # React entry point
├── index.css                     # Tailwind imports
└── App.css                       # Additional styles
```

## Demo Credentials

### Admin Account
- **Email**: admin@test.com
- **Password**: admin123

### Employee Account
- **Email**: employee@test.com
- **Password**: emp123

## Technology Stack

- **Frontend Framework**: React 18+
- **Routing**: React Router v6
- **State Management**: Context API
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **ID Generation**: UUID v4
- **Data Persistence**: localStorage

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm

### Installation Steps

1. **Clone or navigate to the project**
   ```bash
   cd employee_management_system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173/
   ```

## Usage Guide

### For Admins

1. **Login** with admin credentials
2. **Navigate to Employees** from the sidebar
3. **Add Employee**:
   - Click "+ Add Employee"
   - Fill in employee details
   - Upload profile photo (optional)
   - Set weekly availability
   - Click "Add Employee"

4. **Edit Employee**:
   - Click "Edit" on any employee
   - Modify details as needed
   - Click "Update Employee"

5. **View Employee Details**:
   - Click "View" on any employee
   - See all employee information and availability

6. **Delete Employee**:
   - Click "Delete" on any employee
   - Confirm deletion

### For Employees

1. **Login** with employee credentials
2. **View Dashboard** to see your:
   - Email
   - Account type
   - Status
3. **Check Weekly Schedule** to see work hours
4. **Use Quick Actions** for common tasks

## Employee Data Structure

```javascript
{
  id: "uuid",
  name: "John Doe",
  role: "Full-time",              // Full-time, Part-time, Contractor
  department: "IT",
  profilePhoto: "base64-string",  // Optional
  contact: {
    email: "john@example.com",
    phone: "+1 (555) 000-0000"
  },
  availability: [
    { day: "Monday", start: "09:00", end: "17:00" },
    { day: "Tuesday", start: "09:00", end: "17:00" },
    // ... etc for each day
  ],
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
}
```

## Key Features Explained

### Context API for State Management

#### AuthContext
- Manages user authentication state
- Handles signup, login, logout
- Stores user role for authorization
- Persists user to localStorage

#### EmployeeContext
- Manages employee list data
- Provides CRUD operations (Create, Read, Update, Delete)
- Persists data to localStorage

### Route Protection

- **PrivateRoute**: Redirects unauthenticated users to login
- **AdminRoute**: Redirects non-admin users to employee schedule page

### localStorage Persistence
- User data persists across browser sessions
- Employee data automatically saved and loaded

## Styling with Tailwind CSS

All components are styled using Tailwind CSS utility classes:
- Responsive design with mobile-first approach
- Consistent color scheme (blue for primary, gray for neutral)
- Professional UI components (buttons, forms, cards, layouts)

## Building for Production

```bash
npm run build
```

This generates optimized production files in the `dist/` directory.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Future Enhancements

- [ ] Firebase integration for real-time database
- [ ] Real authentication with JWT tokens
- [ ] Email notifications
- [ ] Leave/absence management
- [ ] Attendance tracking
- [ ] Performance reviews
- [ ] Payroll management
- [ ] Export employee reports (PDF/Excel)
- [ ] Dashboard analytics and charts
- [ ] Department-wise organization
- [ ] API integration with backend

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using React and Tailwind CSS**
