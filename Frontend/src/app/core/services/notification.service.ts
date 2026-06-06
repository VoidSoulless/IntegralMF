import { Injectable, signal } from '@angular/core';

export interface AppNotification {
  id: number;
  type: 'error' | 'success' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private idCounter = 0;
  private readonly notificationsSignal = signal<AppNotification[]>([]);

  readonly notifications = this.notificationsSignal.asReadonly();

  showError(message: string): void {
    this.push('error', message);
  }

  showSuccess(message: string): void {
    this.push('success', message);
  }

  dismiss(id: number): void {
    this.notificationsSignal.update((items) => items.filter((n) => n.id !== id));
  }

  private push(type: AppNotification['type'], message: string): void {
    const id = ++this.idCounter;
    this.notificationsSignal.update((items) => [...items, { id, type, message }]);
    setTimeout(() => this.dismiss(id), 5000);
  }
}
