'use client';

import { useUIStore } from '@/store';
import { Breadcrumb } from 'antd';
import { Home } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export const Breadcrumbs: React.FC = () => {
  const { breadcrumbs } = useUIStore();

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className="mb-6">
      <Breadcrumb.Item>
        <Link href="/dashboard" className="flex items-end">
          <Home className="w-4 h-4 mt-1" />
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
