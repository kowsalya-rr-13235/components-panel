import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatGridListModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  stats = [
    { title: 'Components', value: 142, icon: 'widgets', change: '+12%', color: '#6366f1', bgColor: '#eef2ff' },
    { title: 'Icons', value: 528, icon: 'emoji_symbols', change: '+8%', color: '#10b981', bgColor: '#ecfdf5' },
    { title: 'Open Requests', value: 23, icon: 'send', change: '-3%', color: '#f59e0b', bgColor: '#fffbeb' },
    { title: 'Documents', value: 67, icon: 'description', change: '+5%', color: '#ec4899', bgColor: '#fdf2f8' },
  ];

  recentActivity = [
    { action: 'Button component updated', user: 'Sarah J.', time: '2 min ago', icon: 'edit' },
    { action: 'New icon set uploaded', user: 'Mike C.', time: '15 min ago', icon: 'upload' },
    { action: 'DataTable v0.9.3 released', user: 'Emily B.', time: '1 hour ago', icon: 'new_releases' },
    { action: 'Request REQ-005 created', user: 'David L.', time: '3 hours ago', icon: 'add_circle' },
  ];
}
