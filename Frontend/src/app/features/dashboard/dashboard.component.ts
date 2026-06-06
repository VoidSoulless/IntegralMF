import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { Project } from '../../models/project.model';
import { Task } from '../../models/task.model';
import { ProjectApiService } from '../../services/project-api.service';
import { TaskApiService } from '../../services/task-api.service';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, LoadingSpinnerComponent, ErrorStateComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly projectApi = inject(ProjectApiService);
  private readonly taskApi = inject(TaskApiService);

  readonly loading = signal(true);
  readonly error = signal(false);
  readonly projects = signal<Project[]>([]);
  readonly tasks = signal<Task[]>([]);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);

    forkJoin({
      projects: this.projectApi.findAll(),
      tasks: this.taskApi.findAll(),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ projects, tasks }) => {
          this.projects.set(projects);
          this.tasks.set(tasks);
        },
        error: () => this.error.set(true),
      });
  }

  taskCountByStatus(status: string): number {
    return this.tasks().filter((t) => t.status === status).length;
  }
}
