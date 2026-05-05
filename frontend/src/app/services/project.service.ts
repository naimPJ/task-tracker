import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project, ProjectCreate } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private apiUrl = 'http://localhost:8000/projects';

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }

  getProject(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id}`);
  }

  createProject(project: ProjectCreate): Observable<Project> {
    // TODO: Send a POST request to `this.apiUrl` with `project` as the body.
    // Hint: this.http.post<Project>(url, body)
    this.http.post<Project>(`${this.apiUrl}`)
    throw new Error('Not implemented');
  }

  deleteProject(id: number): Observable<void> {
    // TODO: Send a DELETE request to `${this.apiUrl}/${id}`
    throw new Error('Not implemented');
  }
}
