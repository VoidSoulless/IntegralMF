import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ProjectApiService } from '../../../services/project-api.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, LoadingSpinnerComponent],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.scss',
})
export class ProjectFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly projectApi = inject(ProjectApiService);
  private readonly auth = inject(AuthService);
  private readonly notifications = inject(NotificationService);

  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly isEditMode = signal(false);
  private projectId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', Validators.maxLength(1000)],
    ownerId: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const currentUser = this.auth.currentUser();

    if (currentUser) {
      this.form.patchValue({ ownerId: currentUser.id });
    }

    if (idParam) {
      this.isEditMode.set(true);
      this.projectId = Number(idParam);
      this.loadProject(this.projectId);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.getRawValue(),
      description: this.form.controls.description.value || null,
    };

    this.saving.set(true);
    const request$ =
      this.isEditMode() && this.projectId
        ? this.projectApi.update(this.projectId, payload)
        : this.projectApi.create(payload);

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        this.notifications.showSuccess(
          this.isEditMode() ? 'Project updated successfully.' : 'Project created successfully.',
        );
        this.router.navigate(['/projects']);
      },
    });
  }

  private loadProject(id: number): void {
    this.loading.set(true);
    this.projectApi
      .findById(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (project) =>
          this.form.patchValue({
            name: project.name,
            description: project.description ?? '',
            ownerId: project.ownerId,
          }),
        error: () => this.router.navigate(['/projects']),
      });
  }
}
