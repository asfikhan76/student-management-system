# Student Management System

A server-rendered Student Management System built with **Express**, **MongoDB (Mongoose)**, and **EJS**. Built as CS 311 – Web Programming assignment.

**Repo:** https://github.com/asfikhan76/student-management-system

## Features

- **User Auth** — Register and login with session-based authentication
- **Password Hashing** — bcrypt password storage and verification
- **Student CRUD** — Add, view, edit, and delete students
- **Search** — Search students by name (case-insensitive)
- **Filter** — Filter students by department
- **Sort** — Sort by GPA (highest first) or name (A–Z)
- **Validation** — GPA constrained to 0–4; roll number and email must be unique
- **Flash Messages** — Success/error feedback via connect-flash
- **EJS + Bootstrap** — Server-rendered views with partial layout
- **Morgan Logging** — Request logging with timestamps

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express 4 |
| Database | MongoDB (Mongoose 8) |
| Templates | EJS |
| Auth | express-session + bcrypt |
| Dev | Nodemon |

## Project Structure

```
student-management/
├── middleware/
│   └── auth.js            # requireLogin guard
├── models/
│   ├── Student.js         # Student schema
│   └── User.js            # User schema (bcrypt hashing)
├── public/
│   ├── css/style.css
│   └── js/script.js
├── routes/
│   ├── authRoutes.js      # register / login / logout
│   └── studentRoutes.js   # student CRUD
├── views/
│   ├── partials/
│   │   ├── layout.ejs
│   │   └── 404.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── students.ejs       # list + search + filter + sort
│   ├── studentDetails.ejs
│   ├── addStudent.ejs
│   └── editStudent.ejs
├── server.js
├── vercel.json
└── package.json
```

## Models

### Student
| Field | Type | Rules |
|-------|------|-------|
| name | String | required |
| rollNumber | Number | required, unique |
| email | String | required, unique |
| department | String | required |
| gpa | Number | 0–4 |
| createdAt | Date | auto |

### User
| Field | Type | Rules |
|-------|------|-------|
| username | String | required, unique, min 3 chars |
| email | String | required, unique |
| password | String | required, min 6 chars, hashed with bcrypt |

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Installation

```bash
git clone https://github.com/asfikhan76/student-management-system.git
cd student-management-system
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
SESSION_SECRET=long_random_secret
```

> **Never commit `.env`** — keep credentials out of version control.

### Run

```bash
npm run dev    # development (nodemon)
npm start      # production
```

Visit http://localhost:3000

## Routes

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/register` | Registration form |
| POST | `/register` | Create account |
| GET | `/login` | Login form |
| POST | `/login` | Authenticate |
| POST | `/logout` | Destroy session |

### Students (login required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | List (supports `?q=`, `?department=`, `?sortBy=`) |
| GET | `/students/add` | Add form |
| POST | `/students/add` | Create student |
| GET | `/students/:id` | Student details |
| GET | `/students/edit/:id` | Edit form |
| PUT | `/students/edit/:id` | Update student |
| DELETE | `/students/delete/:id` | Delete student |

## Deployment (Vercel)

```bash
npm i -g vercel
vercel
vercel --prod
```

Set the same environment variables in Vercel Dashboard → Project → Settings → Environment Variables.

## MongoDB Atlas Notes
- Allow your IP (or `0.0.0.0/0` for testing) under Network Access
- If credentials are ever exposed, rotate the password immediately

## License

MIT
