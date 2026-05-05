# Task Tracker — Learning Skeleton

A full-stack app with **FastAPI** (backend) and **Angular** (frontend).  
Your job: fill in the `TODO` comments and get the app working end-to-end.

---

## Setup

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
# API runs at http://localhost:8000
# Interactive docs at http://localhost:8000/docs
```

### Frontend
```bash
cd frontend
npm install
ng serve
# App runs at http://localhost:4200
```

---

## Your TODO list (in order)

### Step 1 — Fix CORS (`backend/main.py`)
Uncomment the frontend URL in `allowed_origins` so Angular can reach the API.

### Step 2 — Define your schemas (`backend/schemas.py`)
Fill in `TaskUpdate` with optional fields.  
Add `priority` and `due_date` to `TaskBase` once you add them to the model too.

### Step 3 — Add columns to the Task model (`backend/models.py`)
Add `priority` (Integer) and `due_date` (DateTime, nullable) columns.

### Step 4 — Implement task routes (`backend/routers/tasks.py`)
- `PUT /{task_id}` — update a task
- `PATCH /{task_id}/toggle` — flip completed
- `DELETE /{task_id}` — delete a task

### Step 5 — Implement create project (`backend/routers/projects.py`)
Fill in the `POST /` route body.

### Step 6 — Define TypeScript interfaces (`frontend/src/app/models/`)
Fill in `Project`, `ProjectCreate`, `Task`, `TaskCreate`, `TaskUpdate`.

### Step 7 — Implement service methods (`frontend/src/app/services/`)
- `ProjectService`: `createProject`, `deleteProject`
- `TaskService`: `updateTask`, `toggleTask`, `deleteTask`

### Step 8 — Build the project list UI (`frontend/.../project-list/`)
- Wire up `*ngFor` to display projects
- Add empty state message
- Fill in the `onCreateProject` payload
- Implement `onDeleteProject`

### Step 9 — Build the project detail UI (`frontend/.../project-detail/`)
- Fill in `ngOnInit` to load the project and tasks from the route param
- Implement `loadProject`, `loadTasks`
- Fill in the `onAddTask` payload
- Implement `onToggleTask`, `onDeleteTask`
- Build the task list template with checkbox, completed styling, and delete

### Step 10 — Wire up routing (`frontend/src/app/app.routes.ts`)
Import `ProjectDetailComponent` and add the `projects/:id` route.

---

## Stretch goals (after the basics work)
- Add a task `priority` field (1=low, 2=medium, 3=high) — already stubbed in models/schemas
- Add a `due_date` field and display it in the UI
- Filter tasks by completion status
- Add loading spinners while HTTP requests are in flight
- Handle HTTP errors gracefully (show a message when the API is down)
