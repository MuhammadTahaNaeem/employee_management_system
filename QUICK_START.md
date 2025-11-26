# Quick Start Guide - Employee Management System

## 🚀 Getting Started in 2 Minutes

### Step 1: Start the Development Server
```bash
npm run dev
```
The app will open at `http://localhost:5173/`

### Step 2: Login

Choose one of the demo accounts:

**Admin Account:**
- Email: `admin@test.com`
- Password: `admin123`

**Employee Account:**
- Email: `employee@test.com`  
- Password: `emp123`

---

## 📋 What You Can Do

### As an Admin:
1. ➕ Add new employees with all details
2. ✏️ Edit employee information anytime
3. 🗑️ Delete employees from the system
4. 👁️ View employee details and schedules
5. 📷 Upload profile photos for employees
6. 📅 Manage weekly work schedules

### As an Employee:
1. 👤 View your personal profile
2. 📅 See your weekly schedule
3. 🔐 Secure logout

---

## 🎨 Key Pages

### Admin Side:
- `/admin/dashboard` - Main dashboard with stats
- `/admin/employees` - List all employees
- `/admin/employees/add` - Add new employee
- `/admin/employees/:id` - View employee details
- `/admin/employees/:id/edit` - Edit employee

### Employee Side:
- `/employee/schedule` - Personal schedule view

### Public:
- `/login` - Login page
- `/signup` - Create new account

---

## 💾 Data Persistence

All data is automatically saved to your browser's localStorage:
- User authentication data
- Employee records
- Employee schedules

**Note:** Data will be lost if you clear browser cache/cookies.

---

## 🔐 Features Included

✅ Role-based access control
✅ Secure route protection
✅ Profile photo upload support
✅ Weekly schedule management
✅ Employee CRUD operations
✅ Responsive design for all devices
✅ Professional UI with Tailwind CSS
✅ localStorage persistence

---

## 🛠️ Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📁 File Structure

```
src/
├── contexts/          # State management (Auth, Employee)
├── components/        # Route guards & Layout
├── pages/            # UI Pages (Login, Admin, Employee)
│   ├── admin/       # Admin-only pages
│   └── employee/    # Employee pages
└── App.jsx          # Main router
```

---

## 🎯 Try These Actions

### Add an Employee:
1. Login as admin
2. Click "Employees" in sidebar
3. Click "+ Add Employee"
4. Fill in:
   - Name: "Jane Smith"
   - Department: "HR"
   - Email: "jane@company.com"
   - Role: "Full-time"
5. Set availability (default is Mon-Fri 9-5)
6. Click "Add Employee"

### Edit the Employee:
1. Click "Edit" next to Jane Smith
2. Change department to "Finance"
3. Click "Update Employee"

### View Schedule:
1. Login as employee
2. Go to "Your Schedule"
3. See your weekly availability

---

## 💡 Tips

- You can add multiple employees
- Each employee has their own profile and schedule
- Photos are stored as base64 (displayed on detail page)
- Logout and log back in as different users to test access control
- Try adding 3-4 employees to see the list in action

---

## ❓ Need Help?

Check `DOCUMENTATION.md` for detailed information about:
- Data structures
- Technology stack
- Future enhancements
- Detailed feature explanations

---

**Enjoy using the Employee Management System! 🎉**
