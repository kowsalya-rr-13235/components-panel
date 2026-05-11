import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatButtonModule,
    MatInputModule, MatFormFieldModule, MatChipsModule, MatTableModule
  ],
  templateUrl: './requests.component.html',
  styleUrls: ['./requests.component.scss']
})
export class RequestsComponent {
  displayedColumns = ['id', 'title', 'type', 'status', 'date', 'actions'];

  requests = [
    { id: 'REQ-001', title: 'Add DateRange picker', type: 'feature', status: 'open', date: '2025-05-01' },
    { id: 'REQ-002', title: 'Fix tooltip z-index', type: 'bug', status: 'in-progress', date: '2025-05-03' },
    { id: 'REQ-003', title: 'Upgrade chart library', type: 'enhancement', status: 'closed', date: '2025-04-28' },
    { id: 'REQ-004', title: 'Add dark mode support', type: 'feature', status: 'open', date: '2025-05-07' },
  ];
}
