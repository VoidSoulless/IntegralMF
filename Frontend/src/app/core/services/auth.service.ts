import { Injectable, computed, signal } from '@angular/core';
import { AuthUser, LoginRequest, LoginResponse } from '../../models/auth.model';
import { STORAGE_KEYS } from '../constants/storage-keys';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenSignal = signal<string | null>(this.readToken());
  private readonly userSignal = signal<AuthUser | null>(this.readUser());

  readonly token = this.tokenSignal.asReadonly();
  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.tokenSignal());

  setSession(response: LoginResponse): void {
    this.tokenSignal.set(response.token);
    this.userSignal.set(response.user);
    localStorage.setItem(STORAGE_KEYS.accessToken, response.token);
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(response.user));
  }

  logout(): void {
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  private readToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.accessToken);
  }

  private readUser(): AuthUser | null {
    const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}
