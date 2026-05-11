import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

@Component({
  selector: 'app-icon-upload',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './icon-upload.component.html',
  styleUrls: ['./icon-upload.component.scss']
})
export class IconUploadComponent {
  @Output() fileSelected = new EventEmitter<UploadedFile>();

  selectedFile: UploadedFile | null = null;
  dragOver = false;

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
    const files = event.dataTransfer?.files;
    if (files?.length) {
      this.handleFile(files[0]);
    }
  }

  onFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.handleFile(input.files[0]);
    }
  }

  removeFile(): void {
    this.selectedFile = null;
  }

  private handleFile(file: File): void {
    const allowed = ['image/svg+xml', 'image/png', 'image/jpeg'];
    if (!allowed.includes(file.type)) {
      return;
    }
    this.selectedFile = { name: file.name, size: file.size, type: file.type };
    this.fileSelected.emit(this.selectedFile);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024).toFixed(1) + ' KB';
  }
}
