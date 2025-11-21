'use client';
import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Breadcrumbs } from './Breadcrumbs';
import { useUIStore } from '../store';
import { ConfigProvider } from 'antd';

interface MainLayoutProps {
  children: React.ReactNode;
}


export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { sidebarCollapsed } = useUIStore();

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#16a2a2',
          borderRadius: 8,
        },
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <div
          className={`transition-all duration-300 ${
            sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
          }`}
        >
          <Topbar />
          <main className="p-6">
            <Breadcrumbs />
            {children}
          </main>
        </div>
      </div>
    </ConfigProvider>
  );
};
