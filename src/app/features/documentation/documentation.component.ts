import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTreeModule } from '@angular/material/tree';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatButtonModule,
    MatInputModule, MatFormFieldModule, MatTreeModule, MatListModule
  ],
  templateUrl: './documentation.component.html',
  styleUrls: ['./documentation.component.scss']
})
export class DocumentationComponent {
  docs = [
    { title: 'Getting Started', description: 'Quick start guide for the component library', icon: 'rocket_launch', updated: '2025-05-01' },
    { title: 'Design Tokens', description: 'Typography, colors, spacing, and elevation reference', icon: 'palette', updated: '2025-04-28' },
    { title: 'Component API', description: 'Detailed API documentation for all components', icon: 'code', updated: '2025-05-05' },
    { title: 'Contributing', description: 'Guidelines for contributing new components', icon: 'group', updated: '2025-04-20' },
    { title: 'Changelog', description: 'Release notes and version history', icon: 'history', updated: '2025-05-07' },
  ];
}
