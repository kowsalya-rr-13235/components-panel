import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { ComponentProperty } from '../models';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private nextId = 100;
  private propertiesSubject = new BehaviorSubject<ComponentProperty[]>(MOCK_PROPERTIES.slice());

  private get snapshot(): ComponentProperty[] {
    return this.propertiesSubject.value;
  }

  getByComponentId(componentId: string): Observable<ComponentProperty[]> {
    return of(null).pipe(
      delay(200),
      map(() => this.snapshot.filter(p => p.componentId === componentId))
    );
  }

  getById(id: string): Observable<ComponentProperty | undefined> {
    return of(this.snapshot.find(p => p.id === id)).pipe(delay(150));
  }

  create(property: Omit<ComponentProperty, 'id'>): Observable<ComponentProperty> {
    const newProp: ComponentProperty = {
      ...property,
      id: String(this.nextId++)
    };
    this.propertiesSubject.next([...this.snapshot, newProp]);
    return of(newProp).pipe(delay(250));
  }

  update(id: string, changes: Partial<ComponentProperty>): Observable<ComponentProperty> {
    const items = this.snapshot.map(p => p.id === id ? { ...p, ...changes } : p);
    this.propertiesSubject.next(items);
    return of(items.find(p => p.id === id)!).pipe(delay(250));
  }

  delete(id: string): Observable<boolean> {
    this.propertiesSubject.next(this.snapshot.filter(p => p.id !== id));
    return of(true).pipe(delay(200));
  }
}

const MOCK_PROPERTIES: ComponentProperty[] = [
  // Button (id: 1)
  { id: '1',  componentId: '1', name: 'label',    type: 'string',       defaultValue: '\'\'',       required: true,  description: 'Text displayed inside the button.' },
  { id: '2',  componentId: '1', name: 'variant',  type: 'string',       defaultValue: '\'primary\'', required: false, description: 'Visual style variant: primary, secondary, or danger.' },
  { id: '3',  componentId: '1', name: 'disabled', type: 'boolean',      defaultValue: 'false',      required: false, description: 'Whether the button is disabled.' },
  { id: '4',  componentId: '1', name: 'size',     type: 'string',       defaultValue: '\'md\'',     required: false, description: 'Button size: sm, md, or lg.' },
  { id: '5',  componentId: '1', name: 'onClick',  type: 'EventEmitter', defaultValue: '—',          required: false, description: 'Emitted when the button is clicked.' },

  // Modal (id: 2)
  { id: '6',  componentId: '2', name: 'visible',   type: 'boolean',      defaultValue: 'false',      required: true,  description: 'Controls modal visibility.' },
  { id: '7',  componentId: '2', name: 'title',     type: 'string',       defaultValue: '\'\'',       required: false, description: 'Header title text for the modal.' },
  { id: '8',  componentId: '2', name: 'width',     type: 'string',       defaultValue: '\'480px\'',  required: false, description: 'CSS width of the modal window.' },
  { id: '9',  componentId: '2', name: 'closable',  type: 'boolean',      defaultValue: 'true',       required: false, description: 'Show or hide the close icon button.' },
  { id: '10', componentId: '2', name: 'onClose',   type: 'EventEmitter', defaultValue: '—',          required: false, description: 'Emitted when the modal is closed.' },

  // DataTable (id: 3)
  { id: '11', componentId: '3', name: 'data',        type: 'array',        defaultValue: '[]',         required: true,  description: 'Array of row objects to display.' },
  { id: '12', componentId: '3', name: 'columns',     type: 'array',        defaultValue: '[]',         required: true,  description: 'Column definitions with field, header, and width.' },
  { id: '13', componentId: '3', name: 'sortable',    type: 'boolean',      defaultValue: 'true',       required: false, description: 'Enable column header sorting.' },
  { id: '14', componentId: '3', name: 'paginated',   type: 'boolean',      defaultValue: 'false',      required: false, description: 'Enable built-in pagination.' },
  { id: '15', componentId: '3', name: 'rowTemplate', type: 'TemplateRef',  defaultValue: 'null',       required: false, description: 'Custom row template reference.' },

  // Tooltip (id: 4)
  { id: '16', componentId: '4', name: 'text',      type: 'string',  defaultValue: '\'\'',     required: true, description: 'Tooltip text content.' },
  { id: '17', componentId: '4', name: 'position',  type: 'string',  defaultValue: '\'top\'',  required: false, description: 'Placement position: top, bottom, left, right.' },
  { id: '18', componentId: '4', name: 'delay',     type: 'number',  defaultValue: '200',      required: false, description: 'Delay in ms before showing tooltip.' },

  // DatePicker (id: 5)
  { id: '19', componentId: '5', name: 'value',     type: 'string',       defaultValue: 'null',       required: false, description: 'Currently selected date in ISO format.' },
  { id: '20', componentId: '5', name: 'minDate',   type: 'string',       defaultValue: 'null',       required: false, description: 'Minimum selectable date.' },
  { id: '21', componentId: '5', name: 'maxDate',   type: 'string',       defaultValue: 'null',       required: false, description: 'Maximum selectable date.' },
  { id: '22', componentId: '5', name: 'format',    type: 'string',       defaultValue: '\'yyyy-MM-dd\'', required: false, description: 'Display format for the date.' },
  { id: '23', componentId: '5', name: 'onChange',   type: 'EventEmitter', defaultValue: '—',          required: false, description: 'Emitted when a new date is selected.' },
];
