'use client';

import React from 'react';
import { Breadcrumb } from 'antd';
import Link from 'next/link';
import { useUIStore } from '../store';
import { Home } from 'lucide-react';

export const Breadcrumbs: React.FC = () => {
  const { breadcrumbs } = useUIStore();

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className="mb-6">
      <Breadcrumb.Item>
        <Link href="/dashboard" className="flex items-center space-x-1">
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </Breadcrumb.Item>
      {breadcrumbs.map((item, index) => (
        <Breadcrumb.Item key={index}>
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span>{item.label}</span>
          )}
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};
