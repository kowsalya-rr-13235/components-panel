import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SidenavService {
  private openedSubject = new BehaviorSubject<boolean>(true);
  readonly opened$ = this.openedSubject.asObservable();

  toggle(): void {
    this.openedSubject.next(!this.openedSubject.value);
  }

  open(): void {
    this.openedSubject.next(true);
  }

  close(): void {
    this.openedSubject.next(false);
  }
}
