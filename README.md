# 🎓 Student Management System
### Full Stack Mini Project — MongoDB + Express + React + Node.js

---

## 📁 Project Structure

```
student-management/
├── backend/                  ← Node.js + Express API
│   ├── controllers/
│   │   └── studentController.js   ← All CRUD logic
│   ├── models/
│   │   └── Student.js             ← MongoDB schema
│   ├── routes/
│   │   └── studentRoutes.js       ← API routes
│   ├── .env                       ← Environment variables
│   └── server.js                  ← Entry point
│
└── frontend/                 ← React App (Vite)
    └── src/
        ├── api/
        │   └── studentApi.js      ← Axios API calls
        ├── components/
        │   ├── StatsBar.jsx        ← Dashboard stats cards
        │   ├── StudentForm.jsx     ← Add / Edit form
        │   ├── StudentTable.jsx    ← Students table
        │   └── SearchBar.jsx       ← Search & filters
        └── App.jsx                ← Main app component
```

---

## ✅ Prerequisites — Install These First

| Tool | Download |
|------|----------|
| Node.js (v18+) | https://nodejs.org |
| MongoDB Community | https://www.mongodb.com/try/download/community |
| Git (optional) | https://git-scm.com |

---

## 🚀 How to Run the Project

### Step 1 — Start MongoDB
Make sure MongoDB is running on your machine.

**Windows:**
```
net start MongoDB
```
**Mac/Linux:**
```bash
sudo systemctl start mongod
# or
mongod
```

---

### Step 2 — Start the Backend

Open a terminal and run:
```bash
cd student-management/backend
npm install
node server.js
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

---

### Step 3 — Start the Frontend

Open a **second terminal** and run:
```bash
cd student-management/frontend
npm install
npm run dev
```

You should see:
```
  VITE ready in ...ms
  ➜  Local:   http://localhost:5173/
```

Open your browser at **http://localhost:5173** 🎉

---

## 🌐 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/students | Get all students (with search/filter) |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Create a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |
| GET | /api/students/stats | Get dashboard statistics |

### Example — Create a Student (POST)
```json
{
  "firstName": "Oumaima",
  "lastName": "Hammami",
  "email": "oumaima@email.com",
  "studentId": "STU-2024-001",
  "major": "Computer Science",
  "year": 3,
  "gpa": 3.8,
  "status": "Active"
}
```

---

## 🗄️ MongoDB Schema

```javascript
Student {
  firstName:  String (required)
  lastName:   String (required)
  email:      String (required, unique)
  studentId:  String (required, unique)
  major:      String (required)
  year:       Number 1–5 (required)
  gpa:        Number 0–4
  status:     "Active" | "Inactive" | "Graduated"
  createdAt:  Date (auto)
  updatedAt:  Date (auto)
}
```

---

## ✨ Features

- ➕ **Add** students with full validation
- ✏️ **Edit** any student inline
- 🗑️ **Delete** with confirmation dialog
- 🔍 **Search** by name, email, or student ID
- 🔽 **Filter** by status and year
- 📊 **Dashboard stats**: total, active, graduated, inactive, avg GPA
- 📱 Responsive design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Database | MongoDB + Mongoose |
| Backend | Node.js + Express.js |
| Frontend | React 19 + Vite |
| HTTP Client | Axios |
| Styling | Inline CSS (no extra library needed) |
