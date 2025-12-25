export interface PropertyDemo {
  id: string;
  title: string;
  category: 'Layout' | 'Effects' | 'Typography' | 'Positioning' | 'Selectors' | 'Priority' | 'Responsive';
  description: string;
  defaultHTML: string;
  defaultCSS: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}