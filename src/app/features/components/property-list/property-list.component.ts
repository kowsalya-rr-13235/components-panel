import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

import { trigger, state, style, transition, animate } from '@angular/animations';

import { ComponentProperty } from '../models';
import { PropertyService } from '../services/property.service';
import { PropertyFormComponent } from '../property-form/property-form.component';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatIconModule, MatButtonModule, MatTableModule,
    MatChipsModule, MatTooltipModule, MatSnackBarModule,
    MatProgressSpinnerModule, MatDividerModule,
    PropertyFormComponent
  ],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.scss'],
  animations: [
    trigger('expandRow', [
      state('collapsed', style({ height: '0', minHeight: '0', overflow: 'hidden' })),
      state('expanded', style({ height: '*', overflow: 'hidden' })),
      transition('collapsed <=> expanded', animate('250ms cubic-bezier(0.4, 0, 0.2, 1)'))
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class PropertyListComponent implements OnInit {
  @Input() componentId = '';

  properties: ComponentProperty[] = [];
  loading = true;

  displayedColumns = ['expand', 'name', 'type', 'defaultValue', 'required', 'actions'];

  expandedPropertyId: string | null = null;
  showAddForm = false;
  editingProperty: ComponentProperty | null = null;

  constructor(
    private propertyService: PropertyService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.loading = true;
    this.propertyService.getByComponentId(this.componentId).subscribe(props => {
      this.properties = props;
      this.loading = false;
    });
  }

  toggleExpand(prop: ComponentProperty): void {
    this.expandedPropertyId = this.expandedPropertyId === prop.id ? null : prop.id;
  }

  isExpanded(prop: ComponentProperty): boolean {
    return this.expandedPropertyId === prop.id;
  }

  // Add
  showAdd(): void {
    this.showAddForm = true;
    this.editingProperty = null;
  }

  onAddSaved(data: Omit<ComponentProperty, 'id'>): void {
    this.propertyService.create(data).subscribe(() => {
      this.snackBar.open('Property added', 'Close', { duration: 3000 });
      this.showAddForm = false;
      this.loadProperties();
    });
  }

  onAddCancelled(): void {
    this.showAddForm = false;
  }

  // Edit
  startEdit(prop: ComponentProperty): void {
    this.editingProperty = prop;
    this.expandedPropertyId = prop.id;
    this.showAddForm = false;
  }

  onEditSaved(data: Omit<ComponentProperty, 'id'>): void {
    if (!this.editingProperty) return;
    this.propertyService.update(this.editingProperty.id, data).subscribe(() => {
      this.snackBar.open('Property updated', 'Close', { duration: 3000 });
      this.editingProperty = null;
      this.expandedPropertyId = null;
      this.loadProperties();
    });
  }

  onEditCancelled(): void {
    this.editingProperty = null;
  }

  // Delete
  deleteProperty(prop: ComponentProperty): void {
    if (confirm(`Delete property "${prop.name}"?`)) {
      this.propertyService.delete(prop.id).subscribe(() => {
        this.snackBar.open('Property deleted', 'Close', { duration: 3000 });
        this.loadProperties();
      });
    }
  }
}
