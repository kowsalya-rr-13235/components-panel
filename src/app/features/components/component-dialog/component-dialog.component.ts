import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UIComponent, COMPONENT_STATUSES, COMPONENT_OWNERS } from '../models';

export interface ComponentDialogData {
  mode: 'add' | 'edit';
  component?: UIComponent;
}

@Component({
  selector: 'app-component-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatIconModule
  ],
  templateUrl: './component-dialog.component.html',
  styleUrls: ['./component-dialog.component.scss']
})
export class ComponentDialogComponent {
  form: FormGroup;
  statuses = COMPONENT_STATUSES;
  owners = COMPONENT_OWNERS;
  isEdit: boolean;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ComponentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ComponentDialogData
  ) {
    this.isEdit = data.mode === 'edit';
    this.form = this.fb.group({
      name: [data.component?.name ?? '', [Validators.required, Validators.minLength(2)]],
      selector: [data.component?.selector ?? '', [Validators.required, Validators.pattern(/^[a-z][a-z0-9-]*$/)]],
      description: [data.component?.description ?? '', [Validators.required, Validators.maxLength(300)]],
      owner: [data.component?.owner ?? '', Validators.required],
      version: [data.component?.version ?? '', [Validators.required, Validators.pattern(/^\d+\.\d+\.\d+$/)]],
      status: [data.component?.status ?? 'alpha', Validators.required],
    });
  }

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
