import React, { useState } from 'react';
import { Menu, Switch, Space } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeOutlined, 
  InfoCircleOutlined, 
  ContactsOutlined,
  BgColorsOutlined,
  BulbOutlined 
} from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { toggleTheme } from '../../store/theme-slice';
import { colorSchemes } from '../../theme/color-schemes';
import type { RootState } from '../../store';

const menuItems = [
  { 
    label: <Link to="/">Home</Link>, 
    key: '/', 
    icon: <HomeOutlined /> 
  },
  { 
    label: <Link to="/about">About</Link>, 
    key: '/about', 
    icon: <InfoCircleOutlined /> 
  },
  { 
    label: <Link to="/contact">Contact</Link>, 
    key: '/contact', 
    icon: <ContactsOutlined /> 
  },
  { 
    label: <Link to="/themes">Themes</Link>, 
    key: '/themes', 
    icon: <BgColorsOutlined /> 
  },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector((state: RootState) => state.theme.currentTheme);
  const colorScheme = useAppSelector((state: RootState) => state.theme.colorScheme);
  const customColor = useAppSelector((state: RootState) => state.theme.customColor);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([location.pathname]);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const isDark = currentTheme === 'dark';

  // Get primary color - use custom color if scheme is 'custom', otherwise use preset
  const primaryColor = colorScheme === 'custom' && customColor
    ? customColor
    : colorScheme !== 'custom' 
      ? colorSchemes[colorScheme].primary 
      : colorSchemes.green.primary;

  return (
    <div className="h-full" style={{ background: isDark ? '#000000ff' : '#fff' }}>
      <style>{`
        /* Hover effect - grey color */
        .ant-menu-dark .ant-menu-item:hover:not(.ant-menu-item-selected),
        .ant-menu-light .ant-menu-item:hover:not(.ant-menu-item-selected) {
          background-color: ${isDark ? '#374151' : '#f3f4f6'} !important;
        }
        
        /* Selected/Clicked - use theme color */
        .ant-menu-dark .ant-menu-item-selected,
        .ant-menu-light .ant-menu-item-selected {
          background-color: ${primaryColor}20 !important;
          color: ${primaryColor} !important;
        }
        
        .ant-menu-dark .ant-menu-item-selected .ant-menu-item-icon,
        .ant-menu-light .ant-menu-item-selected .ant-menu-item-icon {
          color: ${primaryColor} !important;
        }

        .ant-menu-dark .ant-menu-item-selected a,
        .ant-menu-light .ant-menu-item-selected a {
          color: ${primaryColor} !important;
        }

        /* Selected item hover - slightly darker */
        .ant-menu-dark .ant-menu-item-selected:hover,
        .ant-menu-light .ant-menu-item-selected:hover {
          background-color: ${primaryColor}30 !important;
        }
      `}</style>

      <div 
        className="p-4 text-center  h-15 min-h-15 max-h-15"
        style={{ 
          borderBottom: `1px solid ${isDark ? '#424242' : '#e5e7eb'}`,
          background: isDark ? '#000000ff' : '#fff'
        }}
      >
        <h3 className="m-0 text-lg font-bold" style={{ color: primaryColor }}>
          Click2Go
        </h3>
      </div>
      
      <Menu 
        mode="vertical" 
        theme={isDark ? 'dark' : 'light'}
        items={menuItems}
        selectedKeys={[location.pathname]}
        style={{ 
          border: 'none',
          height: 'calc(100% - 160px)',
          background: isDark ? '#000000ff' : '#fff'
        }}
        onSelect={({ key }) => setSelectedKeys([key])}
      />

      {/* Theme Toggle at Bottom */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          right: 0,
          padding: '16px',
          borderTop: `1px solid ${isDark ? '#424242' : '#e5e7eb'}`,
          background: isDark ? '#000000ff' : '#fff'
        }}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Space>
              <BulbOutlined />
              <span>Dark Mode</span>
            </Space>
            <Switch 
              checked={currentTheme === 'dark'} 
              onChange={handleToggleTheme}
              checkedChildren="On"
              unCheckedChildren="Off"
              style={{
                backgroundColor: currentTheme === 'dark' ? primaryColor : undefined
              }}
            />
          </div>
        </Space>
      </div>
    </div>
  );
};

export default Navbar;