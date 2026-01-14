'use client';

import { Card, Col, Row, Skeleton } from 'antd';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '../store';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  return (

    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Skeleton.Avatar active size={40} shape="square" />
            <Skeleton.Input active size="small" style={{ width: 120 }} />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton.Avatar active size={32} shape="circle" />
            <Skeleton.Avatar active size={32} shape="circle" />
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-[1600px] mx-auto p-6">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <Skeleton.Input active style={{ width: 240, marginBottom: 8 }} />
              <Skeleton.Input active size="small" style={{ width: 180 }} />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton.Button active style={{ width: 200 }} />
              <Skeleton.Avatar active size={40} shape="circle" />
              <Skeleton.Avatar active size={40} shape="circle" />
            </div>
          </div>

          <Row gutter={[24, 24]}>
            {/* Left Column */}
            <Col xs={24} lg={16} className="space-y-6">
              {/* Stats Cards */}
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <Card bordered={false} className="h-full">
                    <Skeleton active paragraph={{ rows: 3 }} />
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card bordered={false} className="h-full">
                    <Skeleton active paragraph={{ rows: 3 }} />
                  </Card>
                </Col>
              </Row>

              {/* Table Card */}
              <Card bordered={false}>
                <div className="mb-4">
                  <Skeleton.Input active style={{ width: 180 }} />
                </div>
                <Skeleton active paragraph={{ rows: 5 }} />
              </Card>
            </Col>

            {/* Right Column */}
            <Col xs={24} lg={8} className="space-y-6">
              {/* Tax Reserve Card */}
              <Card bordered={false} className="bg-gray-900">
                <Skeleton active paragraph={{ rows: 4 }} />
              </Card>

              {/* Quick Actions Card */}
              <Card bordered={false}>
                <div className="mb-4">
                  <Skeleton.Input active style={{ width: 120 }} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Skeleton.Button active block style={{ height: 80 }} />
                  <Skeleton.Button active block style={{ height: 80 }} />
                  <Skeleton.Button active block style={{ height: 80 }} />
                  <Skeleton.Button active block style={{ height: 80 }} />
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
}
