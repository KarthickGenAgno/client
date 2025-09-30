import React from 'react';
import { Layout as AntLayout } from 'antd';
import Navbar from '../components/navbar/navbar';
import Header from './header';
import { Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import type { RootState } from '../store';

const { Sider, Content } = AntLayout;

const Layout: React.FC = () => {
  const currentTheme = useAppSelector((state: RootState) => state.theme.currentTheme);
  
  const isDark = currentTheme === 'dark';

  return (
    <AntLayout className="h-screen overflow-hidden">
      {/* Left Sidebar with Navbar */}
      <Sider 
        width={256} 
        className={`fixed h-screen left-0 top-0 bottom-0 border-r overflow-hidden ${
          isDark 
            ? 'bg-black border-gray-700' 
            : 'bg-white border-gray-200'
        }`}
      >
        <Navbar />
      </Sider>
      
      {/* Main Content Area */}
      <AntLayout className="h-screen flex flex-col">
        {/* Header */}
        <Header />
        
        {/* Content */}
        <Content className={`p-6 flex-1 overflow-y-auto ${
          isDark 
            ? 'bg-black text-white' 
            : 'bg-white text-black'
        }`}>
          {/* This is where the page content will be rendered */}
          <Outlet />
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;