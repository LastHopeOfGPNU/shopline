import { LucideIcon } from 'lucide-react';

export type Language = 'en' | 'zh';

export enum SectionId {
  // Basics
  LOGO = 'logo',
  COLOR = 'color',
  TYPOGRAPHY = 'typography',
  
  // Sub-brand
  SUB_BRAND_LOGO = 'sub_brand_logo',
  SUB_BRAND_SYMBOL = 'sub_brand_symbol',
  
  // Visual Language
  GRAPHIC_DEVICE = 'graphic_device',
  PHOTOGRAPHY = 'photography',
  ILLUSTRATION = 'illustration'
}

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  pantone?: string;
  cmyk?: string;
  rgb?: string;
  usage: string;
  textColor: 'text-white' | 'text-slate-900';
}

export interface LogoRule {
  title: string;
  description: string;
  isDo: boolean; // true for "Do", false for "Don't"
  imageUrl: string;
}