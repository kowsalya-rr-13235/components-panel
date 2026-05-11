import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { IconEntry, IconStatus } from '../models';

export interface IconListParams {
  search?: string;
  status?: IconStatus | '';
  category?: string;
}

@Injectable({ providedIn: 'root' })
export class IconRegistryService {
  private nextId = 30;
  private iconsSubject = new BehaviorSubject<IconEntry[]>(MOCK_ICONS.slice());

  private get snapshot(): IconEntry[] {
    return this.iconsSubject.value;
  }

  list(params: IconListParams = {}): Observable<IconEntry[]> {
    const { search = '', status = '', category = '' } = params;

    return of(null).pipe(
      delay(250),
      map(() => {
        let items = [...this.snapshot];

        if (search) {
          const q = search.toLowerCase();
          items = items.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.tags.some(t => t.toLowerCase().includes(q)) ||
            i.materialIcon.toLowerCase().includes(q)
          );
        }
        if (status) {
          items = items.filter(i => i.status === status);
        }
        if (category) {
          items = items.filter(i => i.category === category);
        }

        return items;
      })
    );
  }

  getById(id: string): Observable<IconEntry | undefined> {
    return of(this.snapshot.find(i => i.id === id)).pipe(delay(150));
  }

  create(icon: Omit<IconEntry, 'id' | 'uploadedDate'>): Observable<IconEntry> {
    const newIcon: IconEntry = {
      ...icon,
      id: String(this.nextId++),
      uploadedDate: new Date().toISOString().split('T')[0]
    };
    this.iconsSubject.next([...this.snapshot, newIcon]);
    return of(newIcon).pipe(delay(300));
  }

  update(id: string, changes: Partial<IconEntry>): Observable<IconEntry> {
    const items = this.snapshot.map(i => i.id === id ? { ...i, ...changes } : i);
    this.iconsSubject.next(items);
    return of(items.find(i => i.id === id)!).pipe(delay(250));
  }

  delete(id: string): Observable<boolean> {
    this.iconsSubject.next(this.snapshot.filter(i => i.id !== id));
    return of(true).pipe(delay(200));
  }

  getCategories(): string[] {
    const cats = new Set(this.snapshot.map(i => i.category));
    return Array.from(cats).sort();
  }

  getStatusCounts(): Record<IconStatus | 'all', number> {
    const all = this.snapshot;
    return {
      all: all.length,
      pending: all.filter(i => i.status === 'pending').length,
      approved: all.filter(i => i.status === 'approved').length,
      deprecated: all.filter(i => i.status === 'deprecated').length
    };
  }
}

const MOCK_ICONS: IconEntry[] = [
  { id: '1',  name: 'Home',           materialIcon: 'home',           category: 'Navigation',    status: 'approved',   requester: 'John Doe',       assignedDeveloper: 'Alice Chen',      tags: ['home', 'house', 'main'],          uploadedDate: '2024-03-10', fileSize: '1.2 KB' },
  { id: '2',  name: 'Settings',       materialIcon: 'settings',       category: 'Actions',       status: 'approved',   requester: 'Jane Smith',     assignedDeveloper: 'Bob Martinez',    tags: ['settings', 'gear', 'config'],     uploadedDate: '2024-03-12', fileSize: '1.5 KB' },
  { id: '3',  name: 'Search',         materialIcon: 'search',         category: 'Actions',       status: 'approved',   requester: 'Mike Ross',      assignedDeveloper: 'Alice Chen',      tags: ['search', 'find', 'magnify'],      uploadedDate: '2024-03-15', fileSize: '0.9 KB' },
  { id: '4',  name: 'Favorite',       materialIcon: 'favorite',       category: 'Social',        status: 'approved',   requester: 'Emily Clark',    assignedDeveloper: 'Carol Williams',  tags: ['heart', 'favorite', 'like'],      uploadedDate: '2024-04-01', fileSize: '1.1 KB' },
  { id: '5',  name: 'Visibility',     materialIcon: 'visibility',     category: 'Actions',       status: 'approved',   requester: 'John Doe',       assignedDeveloper: 'David Kim',       tags: ['eye', 'view', 'visible'],         uploadedDate: '2024-04-05', fileSize: '1.3 KB' },
  { id: '6',  name: 'Delete',         materialIcon: 'delete',         category: 'Actions',       status: 'approved',   requester: 'Jane Smith',     assignedDeveloper: 'Alice Chen',      tags: ['trash', 'remove', 'delete'],      uploadedDate: '2024-04-08', fileSize: '1.0 KB' },
  { id: '7',  name: 'Edit',           materialIcon: 'edit',           category: 'Editor',        status: 'approved',   requester: 'Mike Ross',      assignedDeveloper: 'Eva Petrov',      tags: ['pencil', 'edit', 'write'],        uploadedDate: '2024-04-10', fileSize: '0.8 KB' },
  { id: '8',  name: 'Cloud Upload',   materialIcon: 'cloud_upload',   category: 'File',          status: 'approved',   requester: 'Emily Clark',    assignedDeveloper: 'Bob Martinez',    tags: ['cloud', 'upload', 'save'],        uploadedDate: '2024-04-15', fileSize: '1.4 KB' },
  { id: '9',  name: 'Lock',           materialIcon: 'lock',           category: 'Security',      status: 'approved',   requester: 'John Doe',       assignedDeveloper: 'Carol Williams',  tags: ['lock', 'secure', 'password'],     uploadedDate: '2024-04-18', fileSize: '1.0 KB' },
  { id: '10', name: 'Notifications',  materialIcon: 'notifications',  category: 'Social',        status: 'approved',   requester: 'Jane Smith',     assignedDeveloper: 'David Kim',       tags: ['bell', 'alert', 'notify'],        uploadedDate: '2024-05-01', fileSize: '1.2 KB' },
  { id: '11', name: 'Person',         materialIcon: 'person',         category: 'Social',        status: 'approved',   requester: 'Mike Ross',      assignedDeveloper: 'Alice Chen',      tags: ['user', 'person', 'avatar'],       uploadedDate: '2024-05-05', fileSize: '1.1 KB' },
  { id: '12', name: 'Star',           materialIcon: 'star',           category: 'Social',        status: 'approved',   requester: 'Emily Clark',    assignedDeveloper: 'Eva Petrov',      tags: ['star', 'rate', 'bookmark'],       uploadedDate: '2024-05-08', fileSize: '0.9 KB' },
  { id: '13', name: 'Dashboard',      materialIcon: 'dashboard',      category: 'Navigation',    status: 'approved',   requester: 'John Doe',       assignedDeveloper: 'Bob Martinez',    tags: ['dashboard', 'overview', 'grid'],  uploadedDate: '2024-05-12', fileSize: '1.6 KB' },
  { id: '14', name: 'Chat Bubble',    materialIcon: 'chat_bubble',    category: 'Communication', status: 'pending',    requester: 'Alan Turing',    assignedDeveloper: 'Carol Williams',  tags: ['chat', 'message', 'bubble'],      uploadedDate: '2025-01-20', fileSize: '1.3 KB' },
  { id: '15', name: 'Send',           materialIcon: 'send',           category: 'Communication', status: 'pending',    requester: 'Grace Hopper',   assignedDeveloper: 'David Kim',       tags: ['send', 'mail', 'submit'],         uploadedDate: '2025-02-02', fileSize: '0.7 KB' },
  { id: '16', name: 'Attach File',    materialIcon: 'attach_file',    category: 'Editor',        status: 'pending',    requester: 'Alan Turing',    assignedDeveloper: 'Alice Chen',      tags: ['attach', 'file', 'clip'],         uploadedDate: '2025-02-15', fileSize: '1.0 KB' },
  { id: '17', name: 'Play Circle',    materialIcon: 'play_circle',    category: 'Media',         status: 'pending',    requester: 'Grace Hopper',   assignedDeveloper: 'Eva Petrov',      tags: ['play', 'video', 'media'],         uploadedDate: '2025-03-01', fileSize: '1.4 KB' },
  { id: '18', name: 'Warning',        materialIcon: 'warning',        category: 'Alerts',        status: 'pending',    requester: 'Mike Ross',      assignedDeveloper: 'Bob Martinez',    tags: ['warning', 'alert', 'caution'],    uploadedDate: '2025-03-10', fileSize: '1.1 KB' },
  { id: '19', name: 'Grid View',      materialIcon: 'grid_view',      category: 'Layout',        status: 'deprecated', requester: 'John Doe',       assignedDeveloper: 'Carol Williams',  tags: ['grid', 'layout', 'view'],         uploadedDate: '2023-06-15', fileSize: '1.5 KB' },
  { id: '20', name: 'View List',      materialIcon: 'view_list',      category: 'Layout',        status: 'deprecated', requester: 'Jane Smith',     assignedDeveloper: 'David Kim',       tags: ['list', 'layout', 'rows'],         uploadedDate: '2023-08-20', fileSize: '1.2 KB' },
  { id: '21', name: 'Photo Camera',   materialIcon: 'photo_camera',   category: 'Media',         status: 'deprecated', requester: 'Emily Clark',    assignedDeveloper: 'Alice Chen',      tags: ['camera', 'photo', 'image'],       uploadedDate: '2023-09-01', fileSize: '1.8 KB' },
];
