// TODO: Define the Project interface to match the API response from GET /projects
// Fields to include: id (number), name (string), description (string), created_at (string)
export interface Project {
  // your fields here
  id : number;
  name: string;
  description: string;
  created_at: string;
}

// TODO: Define a ProjectCreate interface used when submitting the create form
// It should only include the fields the API expects in the request body (no id, no created_at)
export interface ProjectCreate {
  // your fields here
  name: string;
  description: string;
}
