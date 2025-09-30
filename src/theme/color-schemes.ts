export type ColorScheme = 'green' | 'blue' | 'purple' | 'orange' | 'red' | 'cyan' | 'custom';

export interface ColorConfig {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  name: string;
  description: string;
}

// Helper function to generate light and dark variants from a color
export const generateColorVariants = (baseColor: string): { light: string; dark: string } => {
  // Simple approach: adjust brightness for light/dark variants
  // In production, you might want to use a color manipulation library
  return {
    light: baseColor,
    dark: baseColor,
  };
};

export const colorSchemes: Record<Exclude<ColorScheme, 'custom'>, ColorConfig> = {
  green: {
    primary: '#22c55e',
    primaryLight: '#4ade80',
    primaryDark: '#16a34a',
    name: 'Green',
    description: 'Fresh and natural',
  },
  blue: {
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    primaryDark: '#2563eb',
    name: 'Blue',
    description: 'Professional and calm',
  },
  purple: {
    primary: '#a855f7',
    primaryLight: '#c084fc',
    primaryDark: '#9333ea',
    name: 'Purple',
    description: 'Creative and modern',
  },
  orange: {
    primary: '#f97316',
    primaryLight: '#fb923c',
    primaryDark: '#ea580c',
    name: 'Orange',
    description: 'Energetic and vibrant',
  },
  red: {
    primary: '#ef4444',
    primaryLight: '#f87171',
    primaryDark: '#dc2626',
    name: 'Red',
    description: 'Bold and powerful',
  },
  cyan: {
    primary: '#06b6d4',
    primaryLight: '#22d3ee',
    primaryDark: '#0891b2',
    name: 'Cyan',
    description: 'Cool and refreshing',
  },
  
  
};