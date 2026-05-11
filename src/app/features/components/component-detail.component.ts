import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { UIComponent } from './models';
import { ComponentRegistryService } from './services/component-registry.service';
import { ComponentDialogComponent, ComponentDialogData } from './component-dialog/component-dialog.component';
import { PropertyListComponent } from './property-list/property-list.component';

@Component({
  selector: 'app-component-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatCardModule, MatIconModule, MatButtonModule, MatChipsModule,
    MatDividerModule, MatDialogModule, MatSnackBarModule, MatProgressSpinnerModule,
    PropertyListComponent
  ],
  templateUrl: './component-detail.component.html',
  styleUrls: ['./component-detail.component.scss']
})
export class ComponentDetailComponent implements OnInit {
  component: UIComponent | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private registryService: ComponentRegistryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.parent?.snapshot.paramMap.get('id')
            || this.route.snapshot.paramMap.get('id');
    if (id) {
      this.registryService.getById(id).subscribe(comp => {
        if (comp) {
          this.component = comp;
        } else {
          this.router.navigate(['/components']);
        }
        this.loading = false;
      });
    }
  }

  openEditDialog(): void {
    if (!this.component) return;

    const data: ComponentDialogData = { mode: 'edit', component: this.component };
    const ref = this.dialog.open(ComponentDialogComponent, {
      width: '600px',
      data,
      autoFocus: 'first-tabbable'
    });

    ref.afterClosed().subscribe(result => {
      if (result && this.component) {
        this.registryService.update(this.component.id, result).subscribe(updated => {
          this.component = updated;
          this.snackBar.open('Component updated', 'Close', { duration: 3000 });
        });
      }
    });
  }

  deleteComponent(): void {
    if (!this.component) return;

    if (confirm(`Delete "${this.component.name}"? This action cannot be undone.`)) {
      this.registryService.delete(this.component.id).subscribe(() => {
        this.snackBar.open('Component deleted', 'Close', { duration: 3000 });
        this.router.navigate(['/components']);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/components']);
  }
}
