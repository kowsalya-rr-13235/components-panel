import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { ComponentProperty, PROPERTY_TYPES } from '../models';

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatCheckboxModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './property-form.component.html',
  styleUrls: ['./property-form.component.scss']
})
export class PropertyFormComponent implements OnInit {
  @Input() property: ComponentProperty | null = null;
  @Input() componentId = '';
  @Output() saved = new EventEmitter<Omit<ComponentProperty, 'id'>>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;
  types = PROPERTY_TYPES;

  get isEdit(): boolean {
    return !!this.property;
  }

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.property?.name ?? '', [Validators.required, Validators.pattern(/^[a-zA-Z][a-zA-Z0-9]*$/)]],
      type: [this.property?.type ?? 'string', Validators.required],
      defaultValue: [this.property?.defaultValue ?? ''],
      required: [this.property?.required ?? false],
      description: [this.property?.description ?? '', [Validators.required, Validators.maxLength(250)]]
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.saved.emit({
        ...this.form.value,
        componentId: this.property?.componentId ?? this.componentId
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
