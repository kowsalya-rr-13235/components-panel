import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, UserRole } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  readonly currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  get isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, _password: string): Observable<User> {
    // TODO: Replace with real API call
    const mockUser: User = {
      id: '1',
      email,
      displayName: 'Admin User',
      role: UserRole.Admin
    };
    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  logout(): void {
    this.currentUserSubject.next(null);
  }

  hasRole(role: UserRole): boolean {
    return this.currentUser?.role === role;
  }
}
