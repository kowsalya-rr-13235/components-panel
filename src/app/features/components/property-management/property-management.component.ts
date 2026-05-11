import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { UIComponent } from '../models';
import { ComponentRegistryService } from '../services/component-registry.service';
import { PropertyListComponent } from '../property-list/property-list.component';

@Component({
  selector: 'app-property-management',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatIconModule, MatButtonModule, MatProgressSpinnerModule,
    PropertyListComponent
  ],
  templateUrl: './property-management.component.html',
  styleUrls: ['./property-management.component.scss']
})
export class PropertyManagementComponent implements OnInit {
  component: UIComponent | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private registryService: ComponentRegistryService
  ) {}

  ngOnInit(): void {
    const id = this.route.parent?.snapshot.paramMap.get('id')
            || this.route.snapshot.paramMap.get('id');
    if (id) {
      this.registryService.getById(id).subscribe(comp => {
        if (comp) {
          this.component = comp;
        } else {
          this.router.navigate(['/components']);
        }
        this.loading = false;
      });
    }
  }

  goBack(): void {
    if (this.component) {
      this.router.navigate(['/components', this.component.id]);
    }
  }
}
