import { Routes } from '@angular/router';
import { ProjectListComponent } from './components/project-list/project-list';

// TODO: Import ProjectDetailComponent from './components/project-detail/project-detail'

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: 'projects', component: ProjectListComponent },

  // TODO: Add a route for 'projects/:id' that renders ProjectDetailComponent
];
