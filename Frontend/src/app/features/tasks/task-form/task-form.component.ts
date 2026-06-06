import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { NotificationService } from '../../../core/services/notification.service';
import { TASK_STATUS_OPTIONS } from '../../../models/task.model';
import { Project } from '../../../models/project.model';
import { ProjectApiService } from '../../../services/project-api.service';
import { TaskApiService } from '../../../services/task-api.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly taskApi = inject(TaskApiService);
  private readonly projectApi = inject(ProjectApiService);
  private readonly notifications = inject(NotificationService);

  readonly statusOptions = TASK_STATUS_OPTIONS;
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly isEditMode = signal(false);
  readonly projects = signal<Project[]>([]);
  private taskId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    description: ['', Validators.maxLength(1000)],
    status: ['TODO', [Validators.required, Validators.maxLength(50)]],
    projectId: [0, [Validators.required, Validators.min(1)]],
    assignedUserId: [null as number | null],
  });

  ngOnInit(): void {
    this.loadProjects();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode.set(true);
      this.taskId = Number(idParam);
      this.loadTask(this.taskId);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const payload = {
      title: raw.title,
      description: raw.description || null,
      status: raw.status,
      projectId: raw.projectId,
      assignedUserId: raw.assignedUserId || null,
    };

    this.saving.set(true);
    const request$ =
      this.isEditMode() && this.taskId
        ? this.taskApi.update(this.taskId, payload)
        : this.taskApi.create(payload);

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.notifications.showSuccess(
          this.isEditMode() ? 'Task updated successfully.' : 'Task created successfully.',
        );
        this.router.navigate(['/tasks']);
      },
    });
  }

  private loadProjects(): void {
    this.projectApi.findAll().subscribe({
      next: (projects) => this.projects.set(projects),
    });
  }

  private loadTask(id: number): void {
    this.loading.set(true);
    this.taskApi
      .findById(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (task) =>
          this.form.patchValue({
            title: task.title,
            description: task.description ?? '',
            status: task.status,
            projectId: task.projectId,
            assignedUserId: task.assignedUserId,
          }),
        error: () => this.router.navigate(['/tasks']),
      });
  }
}
