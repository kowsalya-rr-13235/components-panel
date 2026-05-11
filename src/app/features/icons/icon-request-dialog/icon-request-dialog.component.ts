import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { ICON_CATEGORIES, ICON_DEVELOPERS } from '../models';
import { IconUploadComponent, UploadedFile } from '../icon-upload/icon-upload.component';

@Component({
  selector: 'app-icon-request-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatIconModule, IconUploadComponent
  ],
  templateUrl: './icon-request-dialog.component.html',
  styleUrls: ['./icon-request-dialog.component.scss']
})
export class IconRequestDialogComponent {
  form: FormGroup;
  categories = ICON_CATEGORIES;
  developers = ICON_DEVELOPERS;
  uploadedFile: UploadedFile | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<IconRequestDialogComponent>
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      materialIcon: ['', [Validators.required, Validators.pattern(/^[a-z][a-z0-9_]*$/)]],
      category: ['', Validators.required],
      requester: ['', Validators.required],
      assignedDeveloper: ['', Validators.required],
      tags: [''],
    });
  }

  onFileSelected(file: UploadedFile): void {
    this.uploadedFile = file;
  }

  submit(): void {
    if (this.form.valid) {
      const val = this.form.value;
      this.dialogRef.close({
        name: val.name,
        materialIcon: val.materialIcon,
        category: val.category,
        requester: val.requester,
        assignedDeveloper: val.assignedDeveloper,
        tags: val.tags ? val.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
        status: 'pending',
        fileSize: this.uploadedFile ? `${(this.uploadedFile.size / 1024).toFixed(1)} KB` : '0 KB'
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
