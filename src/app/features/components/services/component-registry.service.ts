import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { UIComponent, ComponentStatus } from '../models';

interface ListParams {
  search?: string;
  status?: ComponentStatus | '';
  owner?: string;
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

interface PaginatedResult {
  data: UIComponent[];
  total: number;
}

@Injectable({ providedIn: 'root' })
export class ComponentRegistryService {
  private nextId = 16;
  private componentsSubject = new BehaviorSubject<UIComponent[]>(MOCK_DATA.slice());

  private get snapshot(): UIComponent[] {
    return this.componentsSubject.value;
  }

  list(params: ListParams = {}): Observable<PaginatedResult> {
    const {
      search = '',
      status = '',
      owner = '',
      sortField = 'name',
      sortDirection = 'asc',
      page = 0,
      pageSize = 10
    } = params;

    return of(null).pipe(
      delay(300),
      map(() => {
        let items = [...this.snapshot];

        // Filter
        if (search) {
          const q = search.toLowerCase();
          items = items.filter(c =>
            c.name.toLowerCase().includes(q) ||
            c.selector.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q)
          );
        }
        if (status) {
          items = items.filter(c => c.status === status);
        }
        if (owner) {
          items = items.filter(c => c.owner === owner);
        }

        // Sort
        items.sort((a, b) => {
          const aVal = (a as unknown as Record<string, unknown>)[sortField] as string;
          const bVal = (b as unknown as Record<string, unknown>)[sortField] as string;
          const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
          return sortDirection === 'asc' ? cmp : -cmp;
        });

        const total = items.length;
        const data = items.slice(page * pageSize, (page + 1) * pageSize);
        return { data, total };
      })
    );
  }

  getById(id: string): Observable<UIComponent | undefined> {
    return of(this.snapshot.find(c => c.id === id)).pipe(delay(200));
  }

  create(component: Omit<UIComponent, 'id' | 'createdDate'>): Observable<UIComponent> {
    const newComp: UIComponent = {
      ...component,
      id: String(this.nextId++),
      createdDate: new Date().toISOString().split('T')[0]
    };
    this.componentsSubject.next([...this.snapshot, newComp]);
    return of(newComp).pipe(delay(300));
  }

  update(id: string, changes: Partial<UIComponent>): Observable<UIComponent> {
    const items = this.snapshot.map(c => c.id === id ? { ...c, ...changes } : c);
    this.componentsSubject.next(items);
    return of(items.find(c => c.id === id)!).pipe(delay(300));
  }

  delete(id: string): Observable<boolean> {
    this.componentsSubject.next(this.snapshot.filter(c => c.id !== id));
    return of(true).pipe(delay(300));
  }
}

const MOCK_DATA: UIComponent[] = [
  { id: '1', name: 'Button', selector: 'app-button', description: 'Standard action button with variants for primary, secondary, and danger states.', owner: 'Core UI Team', version: '2.1.0', status: 'stable', createdDate: '2024-03-15' },
  { id: '2', name: 'Modal', selector: 'app-modal', description: 'Overlay dialog component with backdrop, header, body and footer slots.', owner: 'Core UI Team', version: '1.8.0', status: 'stable', createdDate: '2024-04-02' },
  { id: '3', name: 'DataTable', selector: 'app-data-table', description: 'Feature-rich data table with sorting, pagination, and row selection.', owner: 'Platform Team', version: '0.9.2', status: 'beta', createdDate: '2024-06-10' },
  { id: '4', name: 'Tooltip', selector: 'app-tooltip', description: 'Contextual tooltip that appears on hover with configurable placement.', owner: 'Core UI Team', version: '1.5.1', status: 'stable', createdDate: '2024-02-20' },
  { id: '5', name: 'DatePicker', selector: 'app-date-picker', description: 'Calendar-based date selection with range support and localization.', owner: 'Frontend Team', version: '0.3.0', status: 'alpha', createdDate: '2025-01-08' },
  { id: '6', name: 'Sidebar', selector: 'app-sidebar', description: 'Collapsible navigation sidebar with icon-only collapsed state.', owner: 'Design Team', version: '2.0.0', status: 'stable', createdDate: '2024-01-12' },
  { id: '7', name: 'Dropdown', selector: 'app-dropdown', description: 'Select dropdown with search, multi-select, and custom templates.', owner: 'Core UI Team', version: '1.6.0', status: 'stable', createdDate: '2024-05-04' },
  { id: '8', name: 'Card', selector: 'app-card', description: 'Content container with optional header, media, and action areas.', owner: 'Design Team', version: '1.3.0', status: 'stable', createdDate: '2024-03-22' },
  { id: '9', name: 'Tabs', selector: 'app-tabs', description: 'Tabbed interface for organizing content into switchable panels.', owner: 'Core UI Team', version: '1.4.0', status: 'stable', createdDate: '2024-04-18' },
  { id: '10', name: 'Notification', selector: 'app-notification', description: 'Toast notification service with auto-dismiss and action support.', owner: 'Platform Team', version: '0.7.0', status: 'beta', createdDate: '2024-08-30' },
  { id: '11', name: 'Avatar', selector: 'app-avatar', description: 'User avatar with image, initials, and status indicator support.', owner: 'Design Team', version: '1.0.0', status: 'stable', createdDate: '2024-09-14' },
  { id: '12', name: 'FileUpload', selector: 'app-file-upload', description: 'Drag-and-drop file uploader with progress bar and validation.', owner: 'Frontend Team', version: '0.2.1', status: 'alpha', createdDate: '2025-02-05' },
  { id: '13', name: 'Breadcrumb', selector: 'app-breadcrumb', description: 'Navigation breadcrumb trail with route-based auto generation.', owner: 'Platform Team', version: '1.1.0', status: 'stable', createdDate: '2024-06-01' },
  { id: '14', name: 'Stepper', selector: 'app-stepper', description: 'Multi-step form wizard with validation and navigation controls.', owner: 'Frontend Team', version: '0.5.0', status: 'beta', createdDate: '2024-11-18' },
  { id: '15', name: 'RichTextEditor', selector: 'app-rte', description: 'WYSIWYG editor with toolbar customization and HTML output.', owner: 'Community', version: '0.1.0', status: 'deprecated', createdDate: '2024-07-22' },
];
