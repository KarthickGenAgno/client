import { type ThemeConfig } from 'antd';
import { type ColorScheme, colorSchemes } from './color-schemes';

export const getThemeConfig = (
  mode: 'light' | 'dark', 
  color: ColorScheme,
  customColor?: string | null
): ThemeConfig => {
  // Use custom color if scheme is 'custom', otherwise use preset
  let primaryColor: string;
  let primaryLight: string;
  let primaryDark: string;

  if (color === 'custom' && customColor) {
    primaryColor = customColor;
    // Generate light and dark variants (simplified)
    primaryLight = customColor;
    primaryDark = customColor;
  } else if (color !== 'custom') {
    const colorConfig = colorSchemes[color];
    primaryColor = colorConfig.primary;
    primaryLight = colorConfig.primaryLight;
    primaryDark = colorConfig.primaryDark;
  } else {
    // Fallback to green if custom but no color provided
    primaryColor = '#22c55e';
    primaryLight = '#4ade80';
    primaryDark = '#16a34a';
  }

  const isDark = mode === 'dark';

  return {
    token: {
      colorPrimary: primaryColor,
      colorBgBase: isDark ? '#0a0a0a' : '#ffffff',
      colorTextBase: isDark ? '#ffffff' : '#000000',
      colorBgContainer: isDark ? '#1f1f1f' : '#ffffff',
      colorBgLayout: isDark ? '#0a0a0a' : '#f5f5f5',
      colorBorder: isDark ? '#424242' : '#e5e7eb',
      borderRadius: 6,
    },
    components: {
      Layout: {
        bodyBg: isDark ? '#0a0a0a' : '#f5f5f5',
        siderBg: isDark ? '#1f1f1f' : '#ffffff',
        headerBg: isDark ? '#1f1f1f' : '#ffffff',
      },
      Menu: {
        itemBg: isDark ? '#1f1f1f' : '#ffffff',
        itemSelectedBg: isDark ? `${primaryColor}20` : `${primaryColor}15`,
        itemSelectedColor: primaryColor,
        itemHoverBg: isDark ? '#2a2a2a' : '#f9fafb',
        itemColor: isDark ? '#ffffff' : '#000000',
        darkItemBg: '#1f1f1f',
        darkItemSelectedBg: `${primaryColor}20`,
      },
      Card: {
        colorBgContainer: isDark ? '#1f1f1f' : '#ffffff',
        colorText: isDark ? '#ffffff' : '#000000',
      },
      Typography: {
        colorText: isDark ? '#ffffff' : '#000000',
        colorTextHeading: isDark ? '#ffffff' : '#000000',
      },
      Button: {
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryLight,
        colorPrimaryActive: primaryDark,
      },
    },
  };
};