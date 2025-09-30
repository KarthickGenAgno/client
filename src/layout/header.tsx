import React from 'react';
import { Breadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { HomeOutlined } from '@ant-design/icons';
import { useAppSelector } from '../store/hooks';
import breadcrumbsData from './breadcrumbs.json';
import type { RootState } from '../store';
import { colorSchemes } from '../theme/color-schemes';

interface BreadcrumbItem {
  key: number;
  label: string;
  path: string;
}

interface BreadcrumbConfig {
  path: string;
  title: string;
  breadcrumb: BreadcrumbItem[];
}

const Header: React.FC = () => {
  const location = useLocation();
  const currentTheme = useAppSelector((state: RootState) => state.theme.currentTheme);
  const colorScheme = useAppSelector((state: RootState) => state.theme.colorScheme);
  const customColor = useAppSelector((state: RootState) => state.theme.customColor);

  const isDark = currentTheme === 'dark';

  // Get primary color
  const primaryColor = colorScheme === 'custom' && customColor
    ? customColor
    : colorScheme !== 'custom'
    ? colorSchemes[colorScheme].primary
    : '#22c55e';

  // Find current route configuration
  const currentRoute = (breadcrumbsData as BreadcrumbConfig[]).find(
    (route) => route.path === location.pathname
  );

  // Generate breadcrumb items
  const breadcrumbItems = currentRoute?.breadcrumb.map((item, index) => {
    const isLast = index === currentRoute.breadcrumb.length - 1;

    return {
      title: isLast ? (
        <span style={{ color: primaryColor }} className="font-medium">
          {item.label}
        </span>
      ) : item.path === '/' ? (
        <Link 
          to={item.path}
          className={isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}
        >
          <HomeOutlined />
        </Link>
      ) : (
        <Link 
          to={item.path}
          className={isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}
        >
          {item.label}
        </Link>
      ),
    };
  }) || [];

  return (
    <div
      className={`flex flex-col px-6 border-b h-15 min-h-15 max-h-15 ${
        isDark ? 'bg-black border-gray-700' : 'bg-white border-gray-200'
      }`}
    >
      <div className="flex-1 flex flex-col justify-center py-3">
        {/* Title */}
        <h2 
          className={`text-xl font-bold -mt-1 leading-tight ${isDark ? 'text-white' : 'text-black'}`}
        >
          {currentRoute?.title || 'Page'}
        </h2>
        
        {/* Breadcrumb */}
        {breadcrumbItems.length > 0 && (
          <Breadcrumb
            items={breadcrumbItems}
            separator="/"
            className={`text-sm leading-none ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          />
        )}
      </div>
    </div>
  );
};

export default Header;