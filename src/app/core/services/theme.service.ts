import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private modeSubject = new BehaviorSubject<ThemeMode>('light');
  readonly mode$ = this.modeSubject.asObservable();

  get currentMode(): ThemeMode {
    return this.modeSubject.value;
  }

  toggleTheme(): void {
    const next = this.modeSubject.value === 'light' ? 'dark' : 'light';
    this.modeSubject.next(next);
    document.body.classList.toggle('dark-theme', next === 'dark');
  }
}
