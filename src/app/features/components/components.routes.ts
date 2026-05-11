import { Routes } from '@angular/router';
import { ComponentRegistryComponent } from './component-registry.component';
import { ComponentDetailComponent } from './component-detail.component';
import { PropertyManagementComponent } from './property-management/property-management.component';

export const COMPONENTS_ROUTES: Routes = [
  { path: '', component: ComponentRegistryComponent },
  {
    path: ':id',
    children: [
      { path: '', component: ComponentDetailComponent },
      { path: 'properties', component: PropertyManagementComponent }
    ]
  }
];
