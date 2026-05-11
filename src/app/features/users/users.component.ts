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
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatButtonModule,
    MatInputModule, MatFormFieldModule, MatChipsModule, MatTableModule
  ],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent {
  displayedColumns = ['avatar', 'name', 'email', 'role', 'status', 'actions'];

  users = [
    { name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Admin', status: 'active', initials: 'SJ', color: '#6366f1' },
    { name: 'Mike Chen', email: 'mike@example.com', role: 'Editor', status: 'active', initials: 'MC', color: '#10b981' },
    { name: 'Emily Brown', email: 'emily@example.com', role: 'Viewer', status: 'inactive', initials: 'EB', color: '#f59e0b' },
    { name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'active', initials: 'DL', color: '#ec4899' },
    { name: 'Anna Wilson', email: 'anna@example.com', role: 'Viewer', status: 'active', initials: 'AW', color: '#8b5cf6' },
  ];
}
