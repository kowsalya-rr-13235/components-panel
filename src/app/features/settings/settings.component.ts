import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatIconModule, MatButtonModule,
    MatSlideToggleModule, MatDividerModule, MatListModule
  ],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  settings = [
    { label: 'Email notifications', description: 'Receive email alerts for new requests', enabled: true },
    { label: 'Auto-sync components', description: 'Automatically sync component registry', enabled: false },
    { label: 'Dark mode', description: 'Use dark theme across the application', enabled: false },
    { label: 'Analytics', description: 'Share anonymous usage data', enabled: true },
  ];
}
