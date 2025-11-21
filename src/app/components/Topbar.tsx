'use client';

import React from 'react';
import { Search, Bell, Calendar, Menu } from 'lucide-react';
import { Input, Badge, Avatar, Dropdown } from 'antd';
import { useAuthStore, useUIStore } from '../store';
import type { MenuProps } from 'antd';

export const Topbar: React.FC = () => {
  const { user } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: 'Profile',
    },
    {
      key: 'settings',
      label: 'Settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Logout',
      danger: true,
    },
  ];

  const today = new Date().toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Left section */}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 lg:hidden"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search"
            className="pl-10 w-64 h-10 rounded-lg border-gray-200"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-4">
        {/* Date */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
          <Calendar className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-700">{today}</span>
        </div>

        {/* Notifications */}
        <button className="p-2 rounded-lg hover:bg-gray-100 relative">
          <Badge count={3} size="small">
            <Bell className="w-5 h-5 text-gray-600" />
          </Badge>
        </button>

        {/* User Profile */}
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2">
            <Avatar className="bg-teal-600">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-800">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
        </Dropdown>
      </div>
    </header>
  );
};
