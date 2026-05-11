export interface ComponentProperty {
  id: string;
  componentId: string;
  name: string;
  type: PropertyType;
  defaultValue: string;
  required: boolean;
  description: string;
}

export type PropertyType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'object'
  | 'array'
  | 'function'
  | 'EventEmitter'
  | 'TemplateRef'
  | 'any';

export const PROPERTY_TYPES: PropertyType[] = [
  'string',
  'number',
  'boolean',
  'object',
  'array',
  'function',
  'EventEmitter',
  'TemplateRef',
  'any'
];
