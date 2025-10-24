# Financial Management System

A simple DBMS project for managing college or group expenses using MongoDB, Node.js, Express, and vanilla JavaScript.

## Features

- **User Management**: Add, view, and delete students with role-based access (admin/student)
- **Fund Management**: Record and track fund contributions from students
- **Expense Tracking**: Admin can add and manage expenses
- **Due Calculation**: Automatically calculates total funds, expenses, balance, and shows students who haven't contributed

## Tech Stack

- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Frontend**: HTML, CSS, JavaScript (Vanilla)

## Project Structure

```
financial-management-system/
├── models/
│   ├── Student.js          # Student schema
│   ├── Contribution.js     # Contribution schema
│   └── Expense.js          # Expense schema
├── routes/
│   ├── students.js         # Student CRUD routes
│   ├── contributions.js    # Contribution CRUD routes
│   ├── expenses.js         # Expense CRUD routes
│   └── summary.js          # Summary/dashboard route
├── public/
│   ├── index.html          # Dashboard page
│   ├── students.html       # Student management page
│   ├── contributions.html  # Contribution management page
│   ├── expenses.html       # Expense management page
│   ├── styles.css          # Global styles
│   ├── dashboard.js        # Dashboard functionality
│   ├── students.js         # Student page functionality
│   ├── contributions.js    # Contribution page functionality
│   └── expenses.js         # Expense page functionality
├── server.js               # Main server file
└── package.json            # Dependencies
```

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) installed
- **MongoDB** installed and running locally, or access to a MongoDB Atlas account

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd /home/aflah/Documents/dbmsProjectFinance/new
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Make sure MongoDB is running**:
   
   - **Local MongoDB**: Start the MongoDB service
     ```bash
     sudo systemctl start mongod
     ```
   
   - **MongoDB Atlas**: Update the connection string in `server.js` (line 8):
     ```javascript
     const MONGODB_URI = 'your-mongodb-atlas-connection-string';
     ```

## Running the Application

1. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

3. The application will be running on port 3000 by default.

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a single student
- `POST /api/students` - Create a new student
- `DELETE /api/students/:id` - Delete a student

### Contributions
- `GET /api/contributions` - Get all contributions
- `GET /api/contributions/:id` - Get a single contribution
- `POST /api/contributions` - Create a new contribution
- `DELETE /api/contributions/:id` - Delete a contribution

### Expenses
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get a single expense
- `POST /api/expenses` - Create a new expense
- `DELETE /api/expenses/:id` - Delete an expense

### Summary
- `GET /api/summary` - Get financial summary and students who haven't contributed

## Database Schema

### Student
```javascript
{
  name: String (required),
  roll_no: String (required, unique),
  hostel: String (required),
  contact: String (required),
  role: String (enum: ['admin', 'student'], default: 'student')
}
```

### Contribution
```javascript
{
  student_id: ObjectId (ref: Student, required),
  amount: Number (required, min: 0),
  mode_of_payment: String (enum: ['UPI', 'Cash', 'Bank'], required),
  date: Date (default: Date.now)
}
```

### Expense
```javascript
{
  description: String (required),
  amount: Number (required, min: 0),
  date: Date (default: Date.now),
  paid_by: ObjectId (ref: Student, required),
  notes: String (optional)
}
```

## Usage Guide

### 1. Add Students
- Navigate to the **Students** page
- Fill in the form with student details (name, roll number, hostel, contact, role)
- Click "Add Student"
- View all students in the table below

### 2. Record Contributions
- Navigate to the **Contributions** page
- Select a student from the dropdown
- Enter the amount and payment mode
- Select the date of contribution
- Click "Add Contribution"

### 3. Track Expenses
- Navigate to the **Expenses** page
- Enter expense description and amount
- Select who paid for the expense
- Add the date and optional notes
- Click "Add Expense"

### 4. View Dashboard
- Navigate to the **Dashboard** (home page)
- See summary cards showing:
  - Total funds collected
  - Total expenses
  - Current balance
  - Number of students who have contributed
- View list of students who haven't contributed yet

## Troubleshooting

### MongoDB Connection Error
If you see "MongoDB connection error":
- Ensure MongoDB is running: `sudo systemctl status mongod`
- Check the connection string in `server.js`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
If port 3000 is already in use:
- Change the PORT in `server.js` or set environment variable:
  ```bash
  PORT=4000 npm start
  ```

### CORS Issues
If you deploy the frontend and backend separately, update the CORS settings in `server.js`.

## Future Enhancements

Possible additions to this project:
- User authentication and authorization
- Edit functionality for students, contributions, and expenses
- Export data to CSV/PDF
- Email notifications for pending contributions
- Advanced analytics and charts
- Mobile responsive improvements

## License

This project is open source and available for educational purposes.
