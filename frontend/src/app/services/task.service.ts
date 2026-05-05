import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskCreate, TaskUpdate } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private apiUrl = 'http://localhost:8000/tasks';

  constructor(private http: HttpClient) {}

  getTasks(projectId?: number): Observable<Task[]> {
    const url = projectId ? `${this.apiUrl}?project_id=${projectId}` : this.apiUrl;
    return this.http.get<Task[]>(url);
  }

  createTask(task: TaskCreate): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  updateTask(id: number, changes: TaskUpdate): Observable<Task> {
    // TODO: Send a PUT request to `${this.apiUrl}/${id}` with `changes` as the body
    throw new Error('Not implemented');
  }

  toggleTask(id: number): Observable<Task> {
    // TODO: Send a PATCH request to `${this.apiUrl}/${id}/toggle` (no body needed)
    // Hint: this.http.patch<Task>(url, {})
    throw new Error('Not implemented');
  }

  deleteTask(id: number): Observable<void> {
    // TODO: Send a DELETE request to `${this.apiUrl}/${id}`
    throw new Error('Not implemented');
  }
}
