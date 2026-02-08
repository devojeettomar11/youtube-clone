## Author - Devojeet Tomar

✅ `backend/README.md`

```md
# 🎥 YouTube Clone Backend (Node.js + Express + MongoDB)

This is the backend part of the **YouTube Clone Project** built using **Node.js**, **Express.js**, and **MongoDB**.  
It handles authentication, video management, channel management, and comments functionality.

---

## 🚀 Features

- User Registration & Login with JWT Authentication
- Secure Password Hashing using bcryptjs
- Video Upload & Management (CRUD)
- Channel Dashboard support
- Like / Dislike System
- Comment System (Add / Edit / Delete)
- MongoDB Database Integration
- Proper validation and error handling

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- dotenv
- CORS

---

## 📂 Folder Structure

```bash
backend/
│── controllers/
│── models/
│── routes/
│── middleware/
│── server.js
│── package.json
│── .env


⚙️ Installation & Setup
1️⃣ Go to backend folder
Bash
cd backend

2️⃣ Install dependencies
Bash
npm install

🔑 Environment Variables Setup
Create a .env file inside backend folder:
Copy code
Env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

▶️ Run Backend Server
Copy code
npm run dev

Backend will run at:
Bash
http://localhost:5000

📸 Database Screenshots Required
Screenshots of:
Users collection -
Videos collection -
Comments collection -
Channels collection -