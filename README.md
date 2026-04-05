💰 Finance Backend API

A scalable and secure backend system for managing financial data with role-based access control. Built using Node.js, Express, and MongoDB, this project focuses on clean architecture, authentication, and efficient API design.

🚀 Features

User authentication using JWT, role-based access control (Admin, Analyst, Viewer), full CRUD operations for financial records, dashboard analytics (summary, category insights, recent activity), secure password hashing with bcrypt, and environment-based configuration using dotenv.

🛠️ Tech Stack

Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, bcrypt, Postman.

📂 Project Structure

Backend-Project/
│── src/
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── utils/
│ └── app.js
│── .env
│── package.json
│── README.md

⚙️ Setup

Clone the repository, install dependencies, configure environment variables, and run the server.

git clone https://github.com/RICHA-CHAUDHARY/Backend-Project.git
cd Backend-Project
npm install

Create a .env file and add:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run the server:
npm run dev

Server runs at: http://localhost:5000

🔑 API Overview

Auth: Register and login users
Records: Create, read, update, delete financial data
Dashboard: Summary, category insights, recent transactions

👥 Roles

Admin (full access), Analyst (view + analytics), Viewer (read-only)

🧪 Testing

All APIs are tested using Postman for sending requests and verifying responses.

❗ Common Issues

MONGO_URI not defined → check .env
JWT_SECRET missing → add secret key
Server crash → reinstall dependencies using npm install

📌 Future Scope

Refresh tokens, advanced analytics, report export (PDF/CSV), deployment on cloud platforms.

👩‍💻 Author

Richa Chaudhary
