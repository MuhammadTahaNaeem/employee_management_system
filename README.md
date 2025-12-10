# Employee Management System

A modern, responsive web application for managing employees and their schedules. Built with React, Vite, Tailwind CSS, and Firebase.

## 🎯 Features

### For Admins
- ➕ **Add Employees**: Create new employee profiles with detailed information
- ✏️ **Edit Employees**: Update employee details at any time
- 🗑️ **Delete Employees**: Remove employees from the system
- 📊 **Dashboard**: View system statistics and employee overview
- 👥 **Employee Management**: Complete employee list with filters and actions
- 📅 **Availability Management**: Set employee weekly schedules

### For Employees
- 👤 **View Profile**: Access personal information and work email
- 📅 **Check Schedule**: View weekly availability and work hours
- 📋 **Employee Portal**: Access employee-specific features and information

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (if using Git)
```bash
git clone <repository-url>
cd employee_management_system
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## 🔐 Demo Credentials

### Admin Account
- **Email**: `admin@test.com`
- **Password**: `admin123`

### Employee Account
- **Email**: `employee@test.com`
- **Password**: `emp123`

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── AdminLayout.jsx      # Admin dashboard layout
│   ├── AdminRoute.jsx       # Protected admin routes
│   └── PrivateRoute.jsx     # Protected routes
├── contexts/            # React Context for state management
│   ├── AuthContext.jsx      # Authentication logic
│   └── EmployeeContext.jsx  # Employee data management
├── hooks/               # Custom React hooks
│   └── useAuth.jsx          # Authentication hook
├── pages/               # Page components
│   ├── Login.jsx            # Login page
│   ├── Signup.jsx           # Registration page
│   ├── admin/               # Admin pages
│   │   ├── AdminDashboard.jsx
│   │   ├── EmployeeList.jsx
│   │   ├── AddEmployee.jsx
│   │   ├── EditEmployee.jsx
│   │   └── EmployeeDetail.jsx
│   └── employee/            # Employee pages
│       └── EmployeeSchedule.jsx
├── App.jsx              # Main app component with routing
├── main.jsx             # Application entry point
└── index.css            # Global styles with Tailwind

public/                 # Static assets
```

## 🛠️ Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement (HMR).

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally.

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality.

## 🎨 Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication & Firestore)
- **State Management**: React Context API
- **Utilities**: UUID, Autoprefixer, PostCSS

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop browsers
- Tablets
- Mobile devices

## 🎭 User Roles

### Admin
- Full access to employee management features
- Dashboard with system statistics
- Ability to add, edit, and delete employees
- Employee availability scheduling

### Employee
- View personal information
- Check weekly schedule
- Access employee portal
- View account status and benefits information

## 🔒 Security

- User authentication via Firebase
- Role-based access control (RBAC)
- Protected routes for admin and employee features
- Secure data storage with Firestore

## 📝 Environment Setup

The application uses Firebase for backend services. Make sure your Firebase configuration is properly set up in the authentication context.

## 🤝 Support

For issues or questions, please refer to the project documentation or contact the development team.

## 📄 License

This project is private and maintained by MuhammadTahaNaeem.
