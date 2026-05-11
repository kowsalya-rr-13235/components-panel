import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { IconEntry } from '../models';
import { IconRegistryService } from '../services/icon-registry.service';

@Component({
  selector: 'app-icon-preview-dialog',
  standalone: true,
  imports: [
    CommonModule, MatDialogModule, MatIconModule, MatButtonModule,
    MatChipsModule, MatDividerModule, MatSnackBarModule
  ],
  templateUrl: './icon-preview-dialog.component.html',
  styleUrls: ['./icon-preview-dialog.component.scss']
})
export class IconPreviewDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<IconPreviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public icon: IconEntry,
    private iconService: IconRegistryService,
    private snackBar: MatSnackBar
  ) {}

  approve(): void {
    this.iconService.update(this.icon.id, { status: 'approved' }).subscribe(updated => {
      this.snackBar.open('Icon approved', 'Close', { duration: 3000 });
      this.dialogRef.close(updated);
    });
  }

  deprecate(): void {
    this.iconService.update(this.icon.id, { status: 'deprecated' }).subscribe(updated => {
      this.snackBar.open('Icon deprecated', 'Close', { duration: 3000 });
      this.dialogRef.close(updated);
    });
  }

  deleteIcon(): void {
    if (confirm(`Delete icon "${this.icon.name}"?`)) {
      this.iconService.delete(this.icon.id).subscribe(() => {
        this.snackBar.open('Icon deleted', 'Close', { duration: 3000 });
        this.dialogRef.close('deleted');
      });
    }
  }

  close(): void {
    this.dialogRef.close(null);
  }
}
