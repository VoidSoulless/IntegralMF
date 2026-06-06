import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="empty-state">
      <h3 class="empty-title">{{ title }}</h3>
      <p class="empty-message">{{ message }}</p>
      @if (actionLabel && actionLink) {
        <a [routerLink]="actionLink" class="btn btn--primary">{{ actionLabel }}</a>
      }
    </div>
  `,
  styles: `
    .empty-state {
      text-align: center;
      padding: 3rem 1.5rem;
      color: var(--text-muted);
    }

    .empty-title {
      margin: 0 0 0.5rem;
      color: var(--text);
      font-size: 1.1rem;
    }

    .empty-message {
      margin: 0 0 1.25rem;
    }
  `,
})
export class EmptyStateComponent {
  @Input() title = 'No items yet';
  @Input() message = 'Get started by creating your first item.';
  @Input() actionLabel = '';
  @Input() actionLink: string | string[] = '';
}
