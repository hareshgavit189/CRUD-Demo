# 👥 User Management System – MERN Stack CRUD Application

> A full-stack User Management Application developed using the MERN Stack to perform Create, Read, Update, and Delete (CRUD) operations with MongoDB as the database.

**Objective:** To develop a full-stack web application using MongoDB, Express.js, React.js, and Node.js and implement CRUD operations for managing user records.

---

## 📑 Table of Contents

- [Project Overview](#-project-overview)
- [Objective](#-objective)
- [Practical Tasks](#-practical-tasks)
- [Architecture Overview](#-architecture-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [User Model](#-user-model)
- [CRUD Operations](#-crud-operations)
- [API Endpoints](#-api-endpoints)
- [Backend Configuration](#-backend-configuration)
- [Frontend Modules](#-frontend-modules)
- [Application Workflow](#-application-workflow)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Testing APIs](#-testing-apis)
- [Key Features](#-key-features)
- [Concepts Covered](#-concepts-covered)
- [Learning Outcomes](#-learning-outcomes)
- [Practical Checklist](#-practical-checklist)
- [Conclusion](#-conclusion)
- [Author](#-author)

---

## 📌 Project Overview

The **User Management System** is a full-stack web application developed using the MERN Stack.

The application allows users to manage user information through a React-based frontend connected to a Node.js and Express.js backend.

MongoDB is used to store user records, while Mongoose provides a convenient way to define the user schema and interact with the database.

The application implements four fundamental database operations:

- **Create:** Add a new user.
- **Read:** Retrieve and display user records.
- **Update:** Modify existing user information.
- **Delete:** Remove a user record.

The frontend communicates with the backend through REST APIs.

---

## 🎯 Objective

The main objective of this practical is:

> To integrate MongoDB with a Node.js and Express.js backend and develop a React-based application that performs CRUD operations using REST APIs.

---

## 📝 Practical Tasks

- [x] Create a React frontend.
- [x] Set up a Node.js backend.
- [x] Configure Express.js.
- [x] Connect MongoDB using Mongoose.
- [x] Create a User Schema and Model.
- [x] Implement Add User functionality.
- [x] Implement Get All Users functionality.
- [x] Implement Get User By ID functionality.
- [x] Implement Update User functionality.
- [x] Implement Delete User functionality.
- [x] Connect frontend components with backend APIs.
- [x] Perform CRUD operations.

---

## 🏗️ Architecture Overview

The application follows a three-layer architecture.

```text
                 ┌──────────────────────┐
                 │    React Frontend    │
                 │                      │
                 │     Add User         │
                 │     Get Users        │
                 │     Update User      │
                 └──────────┬───────────┘
                            │
                         REST API
                            │
                            ▼
                 ┌──────────────────────┐
                 │     Express.js       │
                 │      Backend         │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   User Controller    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    Mongoose Model    │
                 │      users           │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │      MongoDB         │
                 │      Database        │
                 └──────────────────────┘
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database for storing user records |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | JavaScript runtime for backend |
| Mongoose | MongoDB object modeling |
| JavaScript | Application programming language |
| CSS | Frontend styling |
| REST API | Frontend-backend communication |
| npm | Package management |

### What is MERN Stack?

MERN represents four technologies:

- **M – MongoDB:** Stores application data.
- **E – Express.js:** Handles backend routes and requests.
- **R – React.js:** Builds the frontend interface.
- **N – Node.js:** Runs the backend application.

---

## 📁 Project Structure

```text
CRUD-Operations/
│
├── .vscode/
│
├── backend/
│   │
│   ├── controller/
│   │   └── userController.js
│   │
│   ├── model/
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   └── userRoute.js
│   │
│   ├── node_modules/
│   │
│   ├── .env
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── addUser/
│   │   │   ├── AddUser.jsx
│   │   │   └── addUser.css
│   │   │
│   │   ├── getUser/
│   │   │   ├── User.jsx
│   │   │   └── user.css
│   │   │
│   │   ├── updateUser/
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── index.js
│   │
│   ├── .gitignore
│   ├── package-lock.json
│   └── package.json
│
└── README.md
```

### Folder Responsibilities

| File / Folder | Description |
|---|---|
| `backend/controller/` | Contains user operation logic |
| `userController.js` | Handles Create, Read, Update, and Delete operations |
| `backend/model/` | Contains MongoDB models |
| `userModel.js` | Defines the User Schema |
| `backend/routes/` | Defines API endpoints |
| `userRoute.js` | Maps routes to controller functions |
| `backend/index.js` | Backend entry point and database connection |
| `backend/.env` | Stores environment variables |
| `frontend/src/addUser/` | Add User React component |
| `frontend/src/getUser/` | Display User React component |
| `frontend/src/updateUser/` | Update User module |
| `App.jsx` | Main React application component |
| `App.css` | Main application styling |

---

## 🗄️ Database Design

The application uses **MongoDB** as its NoSQL database.

The User model defines the structure of user documents stored in the database.

### Database Structure

```text
MongoDB
   │
   └── Database
         │
         └── users
               │
               ├── User 1
               ├── User 2
               └── User 3
```

### User Collection Fields

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique document identifier |
| `name` | String | User's name |
| `email` | String | User's email address |
| `address` | String | User's address |

---

## 👤 User Model

File: `backend/model/userModel.js`

The Mongoose schema defines three required fields: `name`, `email`, and `address`.

```javascript
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
});

export default mongoose.model("users", userSchema);
```

### Explanation

- `mongoose.Schema()` defines the structure of user documents.
- `name` stores the user's name.
- `email` stores the user's email address.
- `address` stores the user's address.
- `required: true` makes each field mandatory.
- `mongoose.model("users", userSchema)` creates and exports the model used by the backend.

---

## 🔄 CRUD Operations

CRUD stands for Create, Read, Update, and Delete.

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new user |
| Read | GET | Retrieve user information |
| Update | PUT | Modify existing user information |
| Delete | DELETE | Remove a user record |

### 1. Create – Add User

**Endpoint:**

```http
POST /api/user
```

Example request:

```json
{
    "name": "Rahul Patel",
    "email": "rahul@example.com",
    "address": "Ahmedabad, Gujarat"
}
```

**Working:**

1. User enters information in the React form.
2. Frontend sends a POST request.
3. Express receives the request.
4. The controller processes the information.
5. Mongoose saves the user in MongoDB.
6. Backend returns a response.

### 2. Read – Get All Users

**Endpoint:**

```http
GET /api/users
```

This operation retrieves all user records from MongoDB and displays them in the frontend.

### 3. Read – Get User By ID

**Endpoint:**

```http
GET /api/user/:id
```

This operation retrieves a specific user using their MongoDB document ID.

Example:

```http
GET /api/user/65a123456789abcdef123456
```

### 4. Update – Update User

**Endpoint:**

```http
PUT /api/update/user/:id
```

This operation updates the information of an existing user.

Example request:

```json
{
    "name": "Rahul Patel",
    "email": "rahul.patel@example.com",
    "address": "Surat, Gujarat"
}
```

### 5. Delete – Delete User

**Endpoint:**

```http
DELETE /api/delete/user/:id
```

This operation removes the selected user record from MongoDB using the user's ID.

---

## 🌐 API Endpoints

The following endpoints are taken directly from the project's `userRoute.js` file.

**Base URL:**

```text
http://localhost:8000
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user` | Create a new user |
| GET | `/api/users` | Retrieve all users |
| GET | `/api/user/:id` | Retrieve a user by ID |
| PUT | `/api/update/user/:id` | Update user information |
| DELETE | `/api/delete/user/:id` | Delete a user |

### Route Configuration

File: `backend/routes/userRoute.js`

```javascript
import express from 'express';

import {
    create,
    deleteUser,
    getAllUsers,
    getUserById,
    updateUser
} from '../controller/userController.js';

const route = express.Router();

route.post("/user", create);
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/update/user/:id", updateUser);
route.delete("/delete/user/:id", deleteUser);

export default route;
```

The routes are mounted using the `/api` prefix in the backend entry point.

---

## ⚙️ Backend Configuration

File: `backend/index.js`

The backend performs the following tasks:

1. Imports required packages.
2. Initializes the Express application.
3. Configures JSON request parsing.
4. Enables CORS.
5. Loads environment variables.
6. Connects to MongoDB.
7. Starts the backend server after successful database connection.
8. Registers user API routes.

### Backend Code

```javascript
import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import route from './routes/userRoute.js';
import cors from 'cors';

const app = express();

app.use(bodyParser.json());
app.use(cors());

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log("DB connected successfully.");

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => console.log("Error for DB connection: ", error));

app.use("/api", route);
```

### Important Backend Configurations

| Configuration | Purpose |
|---|---|
| `express()` | Creates the Express application |
| `bodyParser.json()` | Parses incoming JSON request bodies |
| `cors()` | Enables cross-origin requests |
| `dotenv.config()` | Loads environment variables |
| `mongoose.connect()` | Connects to MongoDB |
| `app.listen()` | Starts the backend server |
| `app.use("/api", route)` | Registers user API routes |

---

## ⚛️ Frontend Modules

The frontend is developed using React.js.

### Add User

The Add User component provides a form to enter:

- Name
- Email
- Address

It sends the entered information to the backend to create a new user record.

### Get User

The Get User component retrieves and displays user records from MongoDB through the backend API.

### Update User

The Update User module allows existing user information to be modified.

### Component Structure

```text
React Application
      │
      ▼
    App.jsx
      │
      ├── AddUser.jsx
      │
      ├── User.jsx
      │
      └── Update User Module
```

---

## 🔄 Application Workflow

```text
              User
                │
                ▼
          React Frontend
                │
                ▼
          Express Backend
                │
                ▼
          User API Routes
                │
                ▼
         User Controller
                │
                ▼
          Mongoose Model
                │
                ▼
             MongoDB
                │
                ▼
          API Response
                │
                ▼
          React Frontend
                │
                ▼
          Updated UI
```

---

## 📋 Prerequisites

Before running the project, install:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- [Visual Studio Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/) (optional, for API testing)

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project

```bash
cd CRUD-Operations
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

---

## 🔐 Environment Configuration

Create a `.env` file inside the `backend` directory.

```env
PORT=8000
MONGO_URL=mongodb://127.0.0.1:27017/userDB
```

For MongoDB Atlas, replace the local connection string with your Atlas connection URI.

**Important:** Keep database credentials private. Do not upload your `.env` file to GitHub.

---

## 🚀 Running the Application

### Step 1: Start MongoDB

Make sure your local MongoDB server is running or your MongoDB Atlas database is accessible.

### Step 2: Start Backend Server

Open a terminal:

```bash
cd backend
```

Run the start command configured in `backend/package.json`.

For example:

```bash
npm start
```

If your project has a development script:

```bash
npm run dev
```

Expected terminal output after successful connection:

```text
DB connected successfully.
Server is running on http://localhost:8000
```

### Step 3: Start React Frontend

Open another terminal:

```bash
cd frontend
```

Run the script configured in `frontend/package.json`.

For a typical Create React App setup:

```bash
npm start
```

For a Vite setup:

```bash
npm run dev
```

### Step 4: Open the Application

Open the local frontend URL displayed in the terminal.

---

## 🧪 Testing APIs

The backend APIs can be tested using Postman.

### Suggested Testing Sequence

| No. | Operation | Method | Endpoint |
|---|---|---|---|
| 1 | Add User | POST | `/api/user` |
| 2 | Get All Users | GET | `/api/users` |
| 3 | Get User By ID | GET | `/api/user/:id` |
| 4 | Update User | PUT | `/api/update/user/:id` |
| 5 | Delete User | DELETE | `/api/delete/user/:id` |

### Expected Results

| Test Case | Expected Result |
|---|---|
| Create User | New user record is saved |
| Get All Users | All user records are returned |
| Get User By ID | Selected user record is returned |
| Update User | Existing user information is modified |
| Delete User | Selected user record is removed |

---

## ✨ Key Features

- Add new user records.
- Display all registered users.
- Retrieve a specific user by ID.
- Update existing user information.
- Delete user records.
- Store user data in MongoDB.
- Connect React frontend with Express backend.
- Use Mongoose for database operations.
- Implement REST API endpoints.
- Organize code using controllers, models, and routes.

---

## 🧠 Concepts Covered

### MongoDB

Understanding how to store and retrieve data using a NoSQL database.

### Mongoose

Creating schemas and models to interact with MongoDB.

### Node.js

Running JavaScript on the server side.

### Express.js

Creating routes and handling HTTP requests and responses.

### React.js

Building component-based user interfaces.

### CRUD Operations

Understanding the four fundamental database operations:

```text
Create
  ↓
Read
  ↓
Update
  ↓
Delete
```

### REST API

Understanding how the frontend communicates with the backend through HTTP methods and JSON data.

---

## 🎓 Learning Outcomes

After completing this practical, students will be able to:

- Understand MERN Stack architecture.
- Develop frontend applications using React.
- Build backend applications using Node.js and Express.js.
- Connect MongoDB with a backend application.
- Create Mongoose schemas and models.
- Implement REST API endpoints.
- Perform CRUD operations.
- Retrieve database records using unique IDs.
- Update and delete database records.
- Understand frontend-backend communication.
- Organize a full-stack project using separate modules.

---

## ✅ Practical Checklist

### Frontend

- [x] Create React application.
- [x] Create Add User component.
- [x] Create Get User component.
- [x] Create Update User module.
- [x] Configure App.jsx.
- [x] Add CSS styling.

### Backend

- [x] Initialize Node.js project.
- [x] Configure Express.js.
- [x] Configure CORS.
- [x] Configure body-parser.
- [x] Configure dotenv.
- [x] Create User controller.
- [x] Create User model.
- [x] Create User routes.
- [x] Configure MongoDB connection.

### Database

- [x] Connect MongoDB.
- [x] Define User Schema.
- [x] Store user records.
- [x] Retrieve user records.
- [x] Update user records.
- [x] Delete user records.

### CRUD Operations

- [x] Create User.
- [x] Read All Users.
- [x] Read User By ID.
- [x] Update User.
- [x] Delete User.

---

## 🚀 Future Enhancements

The application can be extended with:

- User authentication and login.
- JWT-based authentication.
- Password hashing.
- Search and filtering.
- Pagination.
- Form validation.
- Improved error handling.
- Responsive user interface.
- User profile management.
- Role-based access control.

---

## 📌 Conclusion

The **User Management System** demonstrates how the MERN Stack can be used to develop a full-stack CRUD application.

The project integrates React.js, Node.js, Express.js, and MongoDB to manage user records through REST APIs.

It provides practical experience with database integration, backend development, frontend communication, Mongoose models, and CRUD operations.

```text
React.js
    +
Node.js
    +
Express.js
    +
MongoDB
    =
MERN Stack CRUD Application
```

---

## 👨‍💻 Author

**Haresh Gavit**

**Project:** User Management System – MERN Stack CRUD Operations
