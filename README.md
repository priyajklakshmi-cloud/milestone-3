# Task Management System

A RESTful Task Management API built using Node.js, Express.js, MongoDB and Mongoose.

## Features

- Create a new task
- View all tasks
- View a single task by ID
- Update tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- Task summary statistics
- Input validation and error handling
- Pagination

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- dotenv
- nodemon

## Project Structure

```text
Task-Management-System/
├── config/
│   └── db.js
├── models/
│   └── task.js
├── routes/
│   └── taskRoutes.js
├── server.js
├── .env
├── .env.example
├── .gitignore
└── package.json
```

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Configure MongoDB connection in the `.env` file.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management
```

5. Start the development server:

```bash
npm run dev
```

Server URL: `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check server |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Task statistics |

## Query Parameters

- `status=Pending` – Filter by status
- `priority=High` – Filter by priority
- `search=Assignment` – Search by title
- `sort=latest` – Latest tasks first
- `sort=oldest` – Oldest tasks first
- `sort=dueDate` – Due date order
- `page=1&limit=5` – Pagination

## Testing

All REST API endpoints can be tested using Postman.

## Database

MongoDB database name: `task_management`

Collection name: `tasks`

## Author

Lakshmi Priya J K