import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Project } from '../../../models/project.model';
import { ProjectApiService } from '../../../services/project-api.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ErrorStateComponent } from '../../../shared/components/error-state/error-state.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-projects-list',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    LoadingSpinnerComponent,
    ErrorStateComponent,
    EmptyStateComponent,
  ],
  templateUrl: './projects-list.component.html',
  styleUrl: './projects-list.component.scss',
})
export class ProjectsListComponent implements OnInit {
  private readonly projectApi = inject(ProjectApiService);

  readonly loading = signal(true);
  readonly error = signal(false);
  readonly projects = signal<Project[]>([]);
  readonly deletingId = signal<number | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);

    this.projectApi
      .findAll()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (projects) => this.projects.set(projects),
        error: () => this.error.set(true),
      });
  }

  deleteProject(id: number): void {
    if (!confirm('Delete this project?')) {
      return;
    }

    this.deletingId.set(id);
    this.projectApi
      .delete(id)
      .pipe(finalize(() => this.deletingId.set(null)))
      .subscribe({
        next: () => this.projects.update((items) => items.filter((p) => p.id !== id)),
      });
  }
}
