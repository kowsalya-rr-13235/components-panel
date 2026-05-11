import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

import { UIComponent, ComponentStatus, COMPONENT_STATUSES, COMPONENT_OWNERS } from './models';
import { ComponentRegistryService } from './services/component-registry.service';
import { ComponentDialogComponent, ComponentDialogData } from './component-dialog/component-dialog.component';

@Component({
  selector: 'app-component-registry',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatIconModule, MatButtonModule, MatChipsModule,
    MatInputModule, MatFormFieldModule, MatTableModule, MatPaginatorModule,
    MatSortModule, MatSelectModule, MatMenuModule, MatDialogModule,
    MatSnackBarModule, MatTooltipModule, MatProgressSpinnerModule
  ],
  templateUrl: './component-registry.component.html',
  styleUrls: ['./component-registry.component.scss']
})
export class ComponentRegistryComponent implements OnInit, AfterViewInit {
  displayedColumns = ['name', 'selector', 'owner', 'version', 'status', 'createdDate', 'actions'];
  dataSource = new MatTableDataSource<UIComponent>([]);
  loading = false;

  // Filters
  searchQuery = '';
  statusFilter: ComponentStatus | '' = '';
  ownerFilter = '';
  statuses = COMPONENT_STATUSES;
  owners = COMPONENT_OWNERS;

  // Pagination
  totalItems = 0;
  pageSize = 10;
  pageIndex = 0;

  // Sort
  sortField = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private searchSubject = new Subject<string>();

  constructor(
    private registryService: ComponentRegistryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadData();
    });

    this.loadData();
  }

  ngAfterViewInit(): void {
    // Sort handled manually via API call
  }

  loadData(): void {
    this.loading = true;
    this.registryService.list({
      search: this.searchQuery,
      status: this.statusFilter,
      owner: this.ownerFilter,
      sortField: this.sortField,
      sortDirection: this.sortDirection,
      page: this.pageIndex,
      pageSize: this.pageSize
    }).subscribe(result => {
      this.dataSource.data = result.data;
      this.totalItems = result.total;
      this.loading = false;
    });
  }

  onSearchChange(value: string): void {
    this.searchSubject.next(value);
  }

  onFilterChange(): void {
    this.pageIndex = 0;
    this.loadData();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.statusFilter = '';
    this.ownerFilter = '';
    this.pageIndex = 0;
    this.loadData();
  }

  onSortChange(sort: Sort): void {
    this.sortField = sort.active;
    this.sortDirection = sort.direction as 'asc' | 'desc' || 'asc';
    this.loadData();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadData();
  }

  openAddDialog(): void {
    const data: ComponentDialogData = { mode: 'add' };
    const ref = this.dialog.open(ComponentDialogComponent, {
      width: '600px',
      data,
      autoFocus: 'first-tabbable'
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.registryService.create(result).subscribe(() => {
          this.snackBar.open('Component registered successfully', 'Close', { duration: 3000 });
          this.loadData();
        });
      }
    });
  }

  openEditDialog(component: UIComponent): void {
    const data: ComponentDialogData = { mode: 'edit', component };
    const ref = this.dialog.open(ComponentDialogComponent, {
      width: '600px',
      data,
      autoFocus: 'first-tabbable'
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.registryService.update(component.id, result).subscribe(() => {
          this.snackBar.open('Component updated successfully', 'Close', { duration: 3000 });
          this.loadData();
        });
      }
    });
  }

  deleteComponent(component: UIComponent): void {
    if (confirm(`Delete "${component.name}"? This action cannot be undone.`)) {
      this.registryService.delete(component.id).subscribe(() => {
        this.snackBar.open('Component deleted', 'Close', { duration: 3000 });
        this.loadData();
      });
    }
  }

  viewDetails(component: UIComponent): void {
    this.router.navigate(['/components', component.id]);
  }

  get hasActiveFilters(): boolean {
    return !!(this.searchQuery || this.statusFilter || this.ownerFilter);
  }
}
