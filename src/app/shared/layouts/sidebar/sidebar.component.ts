import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NavItem } from '../../../core/models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatTooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() collapsed = false;

  mainNavItems: NavItem[] = [
    { label: 'Dashboard', icon: 'space_dashboard', route: '/dashboard' },
    { label: 'Components', icon: 'widgets', route: '/components' },
    { label: 'Icons', icon: 'emoji_symbols', route: '/icons' },
    { label: 'Requests', icon: 'send', route: '/requests' },
    { label: 'Documentation', icon: 'description', route: '/documentation' },
  ];

  bottomNavItems: NavItem[] = [
    { label: 'Users', icon: 'group', route: '/users' },
    { label: 'Settings', icon: 'settings', route: '/settings' },
  ];
}
