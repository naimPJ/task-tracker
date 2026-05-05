// TODO: Define the Task interface to match the API response from GET /tasks
// Fields: id, title, description, completed (boolean), project_id, created_at
// Bonus: add priority (number) and due_date (string | null) once you add them to the backend
export interface Task {
  // your fields here
  id: number;
  title: string;
  description: string;
  completed: boolean;
  project_id: number;
  created_at: string;
}

// TODO: Define TaskCreate — fields sent when creating a task (no id, no completed, no created_at)
// Must include project_id
export interface TaskCreate {
  // your fields here
  title: string;
  description: string;
  project_id: number;
}

// TODO: Define TaskUpdate — all fields optional except none required
// Used for the PUT /tasks/:id endpoint
export interface TaskUpdate {
  // your fields here
  title?: string;
  description?: string;
  completed?: boolean;
}
