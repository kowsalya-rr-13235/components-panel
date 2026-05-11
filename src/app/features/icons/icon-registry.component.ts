import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatBadgeModule } from '@angular/material/badge';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

import { IconEntry, IconStatus, ICON_STATUSES, ICON_CATEGORIES } from './models';
import { IconRegistryService } from './services/icon-registry.service';
import { IconPreviewDialogComponent } from './icon-preview-dialog/icon-preview-dialog.component';
import { IconRequestDialogComponent } from './icon-request-dialog/icon-request-dialog.component';

@Component({
  selector: 'app-icon-registry',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatIconModule, MatButtonModule,
    MatInputModule, MatFormFieldModule, MatTabsModule,
    MatSelectModule, MatChipsModule, MatMenuModule,
    MatTooltipModule, MatDialogModule, MatSnackBarModule,
    MatProgressSpinnerModule, MatBadgeModule
  ],
  templateUrl: './icon-registry.component.html',
  styleUrls: ['./icon-registry.component.scss']
})
export class IconRegistryComponent implements OnInit {
  icons: IconEntry[] = [];
  loading = true;

  // Filters
  searchQuery = '';
  statusFilter: IconStatus | '' = '';
  categoryFilter = '';
  categories = ICON_CATEGORIES;

  // Status tabs
  statusTabs: { label: string; value: IconStatus | '' }[] = [
    { label: 'All', value: '' },
    { label: 'Approved', value: 'approved' },
    { label: 'Pending', value: 'pending' },
    { label: 'Deprecated', value: 'deprecated' }
  ];
  statusCounts: Record<string, number> = {};

  private searchSubject = new Subject<string>();

  constructor(
    private iconService: IconRegistryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => this.loadIcons());

    this.loadIcons();
    this.updateCounts();
  }

  loadIcons(): void {
    this.loading = true;
    this.iconService.list({
      search: this.searchQuery,
      status: this.statusFilter,
      category: this.categoryFilter
    }).subscribe(icons => {
      this.icons = icons;
      this.loading = false;
    });
  }

  onSearchChange(value: string): void {
    this.searchSubject.next(value);
  }

  onStatusTabChange(index: number): void {
    this.statusFilter = this.statusTabs[index].value;
    this.loadIcons();
  }

  onCategoryChange(): void {
    this.loadIcons();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.categoryFilter = '';
    this.loadIcons();
  }

  // Preview dialog
  openPreview(icon: IconEntry): void {
    const ref = this.dialog.open(IconPreviewDialogComponent, {
      width: '520px',
      data: icon,
      autoFocus: false
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.loadIcons();
        this.updateCounts();
      }
    });
  }

  // Request new icon
  openRequestDialog(): void {
    const ref = this.dialog.open(IconRequestDialogComponent, {
      width: '620px',
      autoFocus: 'first-tabbable'
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.iconService.create(result).subscribe(() => {
          this.snackBar.open('Icon request submitted', 'Close', { duration: 3000 });
          this.loadIcons();
          this.updateCounts();
        });
      }
    });
  }

  private updateCounts(): void {
    this.statusCounts = this.iconService.getStatusCounts();
  }

  getStatusTabCount(tab: { value: IconStatus | '' }): number {
    if (!tab.value) return this.statusCounts['all'] || 0;
    return this.statusCounts[tab.value] || 0;
  }

  get hasActiveFilters(): boolean {
    return !!(this.searchQuery || this.categoryFilter);
  }
}
