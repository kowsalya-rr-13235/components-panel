export interface UIComponent {
  id: string;
  name: string;
  selector: string;
  description: string;
  owner: string;
  version: string;
  status: ComponentStatus;
  createdDate: string;
}

export type ComponentStatus = 'stable' | 'beta' | 'alpha' | 'deprecated';

export const COMPONENT_STATUSES: ComponentStatus[] = ['stable', 'beta', 'alpha', 'deprecated'];

export const COMPONENT_OWNERS = [
  'Design Team',
  'Platform Team',
  'Frontend Team',
  'Core UI Team',
  'Community',
];
