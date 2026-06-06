import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-notification-toast',
  standalone: true,
  template: `
    <div class="toast-container" aria-live="polite">
      @for (notification of notifications.notifications(); track notification.id) {
        <div class="toast toast--{{ notification.type }}" role="alert">
          <span>{{ notification.message }}</span>
          <button
            type="button"
            class="toast-close"
            (click)="notifications.dismiss(notification.id)"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .toast-container {
      position: fixed;
      top: 1rem;
      right: 1rem;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      max-width: min(24rem, calc(100vw - 2rem));
    }

    .toast {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1rem;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-md);
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      font-size: 0.9rem;
    }

    .toast--error {
      border-color: color-mix(in srgb, var(--danger) 40%, var(--border));
    }

    .toast--success {
      border-color: color-mix(in srgb, var(--success) 40%, var(--border));
    }

    .toast-close {
      border: none;
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 1.1rem;
      line-height: 1;
      padding: 0;
    }
  `,
})
export class NotificationToastComponent {
  readonly notifications = inject(NotificationService);
}
