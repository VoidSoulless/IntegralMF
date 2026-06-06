import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  template: `
    <div class="error-state" role="alert">
      <div class="error-icon" aria-hidden="true">!</div>
      <h3 class="error-title">{{ title }}</h3>
      <p class="error-message">{{ message }}</p>
      @if (retryable) {
        <button type="button" class="btn btn--secondary" (click)="retry.emit()">Try again</button>
      }
    </div>
  `,
  styles: `
    .error-state {
      text-align: center;
      padding: 2.5rem 1.5rem;
    }

    .error-icon {
      width: 3rem;
      height: 3rem;
      margin: 0 auto 1rem;
      border-radius: 50%;
      background: color-mix(in srgb, var(--danger) 15%, transparent);
      color: var(--danger);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.25rem;
    }

    .error-title {
      margin: 0 0 0.5rem;
      font-size: 1.1rem;
    }

    .error-message {
      margin: 0 0 1.25rem;
      color: var(--text-muted);
    }
  `,
})
export class ErrorStateComponent {
  @Input() title = 'Something went wrong';
  @Input() message = 'Please try again later.';
  @Input() retryable = true;
  @Output() retry = new EventEmitter<void>();
}
