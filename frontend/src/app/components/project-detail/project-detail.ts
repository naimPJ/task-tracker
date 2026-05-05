import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { TaskService } from '../../services/task.service';
import { Project } from '../../models/project.model';
import { Task, TaskCreate } from '../../models/task.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-detail.html',
})
export class ProjectDetailComponent implements OnInit {
  project: Project | null = null;
  tasks: Task[] = [];
  newTaskTitle = '';
  newTaskDescription = '';

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    // TODO: Read the `id` param from `this.route.snapshot.paramMap.get('id')`
    //       Convert it to a number, then call loadProject(id) and loadTasks(id)
  }

  loadProject(id: number): void {
    // TODO: Call projectService.getProject(id) and assign the result to this.project
  }

  loadTasks(projectId: number): void {
    // TODO: Call taskService.getTasks(projectId) and assign the result to this.tasks
  }

  onAddTask(): void {
    if (!this.newTaskTitle.trim() || !this.project) return;

    const payload: TaskCreate = {
      // TODO: Build the payload from newTaskTitle, newTaskDescription, and this.project.id
    } as TaskCreate;

    this.taskService.createTask(payload).subscribe(() => {
      this.newTaskTitle = '';
      this.newTaskDescription = '';
      this.loadTasks(this.project!.id);
    });
  }

  onToggleTask(taskId: number): void {
    // TODO: Call taskService.toggleTask(taskId), then reload tasks
  }

  onDeleteTask(taskId: number): void {
    // TODO: Call taskService.deleteTask(taskId), then reload tasks
  }
}
