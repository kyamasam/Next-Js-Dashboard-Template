'use client';

import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Table, Tag, Button, Select, Statistic } from 'antd';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Send,
  Plus,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore, useCompanyStore } from '../store';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatPercentage, formatDate } from '../utils/format';
import { useRouter } from 'next/navigation';

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  currency?: string;
  icon: React.ReactNode;
  description?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  currency = 'EUR',
  icon,
  description,
}) => {
  const isPositive = change >= 0;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">
            {formatCurrency(value, currency)}
          </h3>
          <div className="flex items-center space-x-1">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span
              className={`text-sm font-medium ${
                isPositive ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {formatPercentage(change)}
            </span>
          </div>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
        <div className="p-3 bg-teal-50 rounded-lg">{icon}</div>
      </div>
    </Card>
  );
};

const DashboardPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const { company } = useCompanyStore();
  const router = useRouter();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Dashboard' }]);
  }, [setBreadcrumbs]);

  // Mock data
  const stats = {
    totalBalance: 320845.2,
    income: 12378.2,
    expenses: 5788.21,
    taxReserve: 14376.16,
    totalSaving: 3765.35,
    businessAccount: 8672.2,
  };

  const recentActivities = [
    {
      key: '1',
      type: 'Bank Transfer',
      description: 'Theo Lawrence - Oct 18, 2024',
      amount: 99600,
      status: 'Success',
      date: '2024-10-18',
    },
    {
      key: '2',
      type: 'Credit Card',
      description: 'Amy March',
      amount: 4540.2,
      status: 'Pending',
      date: '2024-10-17',
    },
  ];

  const columns = [
    {
      title: 'TYPE',
      dataIndex: 'type',
      key: 'type',
      render: (text: string) => <span className="font-medium">{text}</span>,
    },
    {
      title: 'AMOUNT',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => (
        <span className="font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Success' ? 'success' : 'warning'}>{status}</Tag>
      ),
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Top Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {company?.name || 'User'}</p>
          </div>
          <div className="flex items-center space-x-3">
            <Select
              defaultValue="weekly"
              className="w-32"
              options={[
                { value: 'daily', label: 'Daily' },
                { value: 'weekly', label: 'Weekly' },
                { value: 'monthly', label: 'Monthly' },
              ]}
            />
            <Button
              type="primary"
              icon={<Plus className="w-4 h-4" />}
              className="bg-teal-600 hover:bg-teal-700"
              onClick={() => router.push('/invoices')}
            >
              Add
            </Button>
            <Button icon={<Send className="w-4 h-4" />}>Send</Button>
          </div>
        </div>

        {/* Total Balance Card */}
        <Card className="bg-gradient-to-br from-teal-700 to-teal-600 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-teal-100 mb-2">Total Balance</p>
              <h2 className="text-4xl font-bold mb-2">
                {formatCurrency(stats.totalBalance, 'EUR')}
              </h2>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">+16.8%</span>
              </div>
            </div>
            <Button
              type="text"
              className="text-white hover:bg-white/20"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Export
            </Button>
          </div>
        </Card>

        {/* Stats Grid */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={8}>
            <StatCard
              title="Income"
              value={stats.income}
              change={60.8}
              icon={<TrendingUp className="w-6 h-6 text-teal-600" />}
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <StatCard
              title="Expenses"
              value={stats.expenses}
              change={-1.68}
              icon={<TrendingDown className="w-6 h-6 text-red-600" />}
              description="Last 30 days"
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <StatCard
              title="Tax Reserve"
              value={stats.taxReserve}
              change={38.38}
              icon={<FileText className="w-6 h-6 text-teal-600" />}
              description="vs 7,061.01 Last Period"
            />
          </Col>
        </Row>

        {/* Additional Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12}>
            <Card>
              <Statistic
                title="Total Saving"
                value={stats.totalSaving}
                precision={2}
                prefix="€"
                suffix={
                  <span className="text-sm text-green-600 ml-2">
                    +6.2%
                  </span>
                }
              />
              <p className="text-xs text-gray-500 mt-2">
                vs. 4,116.80 Last Period
              </p>
            </Card>
          </Col>
          <Col xs={24} sm={12}>
            <Card>
              <Statistic
                title="Business Account"
                value={stats.businessAccount}
                precision={2}
                prefix="€"
                suffix={
                  <span className="text-sm text-green-600 ml-2">
                    +80.0%
                  </span>
                }
              />
              <p className="text-xs text-gray-500 mt-2">
                vs. 7,613.14 Last Period
              </p>
            </Card>
          </Col>
        </Row>

        {/* Recent Activity */}
        <Card
          title={
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-teal-600" />
              <span>Recent Activity</span>
            </div>
          }
          extra={
            <Button type="link" className="text-teal-600">
              See All →
            </Button>
          }
        >
          <Table
            columns={columns}
            dataSource={recentActivities}
            pagination={false}
          />
        </Card>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
