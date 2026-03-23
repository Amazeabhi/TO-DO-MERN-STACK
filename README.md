# 🚀 Smart Personal Todo Manager (MERN Stack)

A full-stack **MERN (MongoDB, Express, React, Node.js)** application designed to help users efficiently manage their daily tasks with advanced features like authentication, priority management,, filtering, and progress tracking.

---

## 🔥 Problem Statement

In real life, people often struggle to:
- ❌ Organize daily tasks  
- ❌ Set priorities  
- ❌ Track deadlines  

👉 This application solves these problems by providing a **smart and secure task management system**.

---

## 🎯 Features

### 🔐 Authentication & Security
- User Registration & Login
- JWT-based authentication
- Protected routes (middleware)
- Token expiry handling
- Auto logout with session expiry message

---

### 📋 Task Management (Core)
- ✔ Add Task  
- ✔ Edit Task  
- ✔ Delete Task  
- ✔ Mark Task as Completed  
- ✔ Real-time UI updates  

---

### 🎯 Priority & Deadline
- Priority levels: Low / Medium / High  
- Due date selection  
- Visual representation in UI  

---

### 🔍 Search & Filter
- Search tasks by title  
- Filter by priority  
- Filter by status (Completed / Pending)  
- Optimized frontend filtering (no backend load)  

---

### 📊 Progress Tracking
- Total tasks  
- Completed tasks  
- Pending tasks  
- Progress percentage  
- Animated progress bar  

---

### 🎨 UI/UX Enhancements
- Clean and responsive dashboard  
- Dark / Light mode 🌙☀️  
- Color-coded priorities  
- Toast notifications for success & errors  

---

## ⚙️ Tech Stack

### Frontend
- React.js
- Axios
- CSS (Custom styling)

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JSON Web Token (JWT)

---

## 🧠 Project Architecture
React (Frontend)
↓
API Calls (Axios)
↓
Node.js + Express (Backend)
↓
MongoDB (Database)


---

## 🔄 Project Flow

1. User registers or logs in  
2. JWT token is generated  
3. User accesses dashboard  
4. Performs task operations:
   - Add / Edit / Delete tasks  
   - Set priority & deadlines  
5. Data stored in MongoDB  
6. UI updates instantly  

---

## 🔐 Security Implementation

- JWT Authentication  
- Protected API routes  
- User-specific data access  
- Secure update & delete operations  
- Token verification middleware  
- Session expiration handling  

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Amazeabhi/TO-DO-MERN-STACK.git
cd TO-DO-MERN-STACK
2️⃣ Setup Backend
cd server
npm install
npm start
3️⃣ Setup Frontend
cd client
npm install
npm start
4️⃣ Environment Variables

Create a .env file in the server folder:

MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
PORT=5000
💎 Key Highlights
🔥 Full-stack MERN application
🔥 Secure authentication system
🔥 Feature-rich (CRUD + filters + progress tracking)
🔥 Optimized frontend performance
🔥 Industry-level project structure
📌 Future Improvements
Notifications / reminders
Drag & drop task management
Mobile app version
Team collaboration features
👩‍💻 Author
Abhishek Kumar
