
<img width="1366" height="768" alt="Screenshot 2026-12-14 185147" src="https://github.com/user-attachments/assets/0127c91d-9c3f-411a-9a21-7af2cc0e5228" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 185252" src="https://github.com/user-attachments/assets/c8d876be-b290-4935-8e35-14f8aef8c9e2" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 185313" src="https://github.com/user-attachments/assets/952ea8f6-dcbb-4f89-9830-85745352573d" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 191701" src="https://github.com/user-attachments/assets/954409b0-744e-4c5c-b645-21ebbcc97b9d" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 191724" src="https://github.com/user-attachments/assets/fe052005-c46a-44a1-8654-3a583a64318b" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 191757" src="https://github.com/user-attachments/assets/9d2f90ba-307b-40d9-9cf5-b5f0d292fd99" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 191741" src="https://github.com/user-attachments/assets/3ea979d7-6bd0-4607-a9b5-f09335fa0653" />
<img width="1366" height="768" alt="Screenshot 2026-12-14 191831" src="https://github.com/user-attachments/assets/b0f4144d-ed76-4410-ad4e-0dceee30d469" />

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
