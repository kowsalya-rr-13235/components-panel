export interface IconEntry {
  id: string;
  name: string;
  category: string;
  materialIcon: string;
  status: IconStatus;
  requester: string;
  assignedDeveloper: string;
  tags: string[];
  uploadedDate: string;
  fileSize: string;
}

export type IconStatus = 'pending' | 'approved' | 'deprecated';

export const ICON_STATUSES: IconStatus[] = ['pending', 'approved', 'deprecated'];

export const ICON_CATEGORIES = [
  'Navigation',
  'Actions',
  'Social',
  'Editor',
  'File',
  'Security',
  'Communication',
  'Media',
  'Alerts',
  'Layout'
];

export const ICON_DEVELOPERS = [
  'Alice Chen',
  'Bob Martinez',
  'Carol Williams',
  'David Kim',
  'Eva Petrov'
];
