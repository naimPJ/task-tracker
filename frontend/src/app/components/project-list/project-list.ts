import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { Project, ProjectCreate } from '../../models/project.model';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './project-list.html',
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  newProjectName = '';
  newProjectDescription = '';

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe((data) => {
      this.projects = data;
    });
  }

  onCreateProject(): void {
    if (!this.newProjectName.trim()) return;

    const payload: ProjectCreate = {
      // TODO: Fill in the correct fields from newProjectName and newProjectDescription
    } as ProjectCreate;

    this.projectService.createProject(payload).subscribe(() => {
      this.newProjectName = '';
      this.newProjectDescription = '';
      this.loadProjects();
    });
  }

  onDeleteProject(id: number): void {
    // TODO: Call projectService.deleteProject(id), then reload the list on success
  }
}
