import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-wrap" [class.spinner-wrap--overlay]="overlay">
      <div class="spinner" role="status" aria-label="Loading"></div>
      @if (message) {
        <p class="spinner-message">{{ message }}</p>
      }
    </div>
  `,
  styles: `
    .spinner-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 2rem;
    }

    .spinner-wrap--overlay {
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, var(--surface) 85%, transparent);
      z-index: 10;
      border-radius: inherit;
    }

    .spinner {
      width: 2.5rem;
      height: 2.5rem;
      border: 3px solid var(--border);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .spinner-message {
      margin: 0;
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class LoadingSpinnerComponent {
  @Input() message = '';
  @Input() overlay = false;
}
