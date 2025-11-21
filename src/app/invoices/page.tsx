'use client';

import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Tag, Input, Select, Space, Dropdown } from 'antd';
import { Plus, Search, Filter, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore } from '../store';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency, formatDate } from '../utils/format';
import { useRouter } from 'next/navigation';
import type { MenuProps } from 'antd';

const InvoicesPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Invoices' }]);
  }, [setBreadcrumbs]);

  // Mock data
  const invoices = [
    {
      key: '1',
      id: 'INV-001',
      invoiceNumber: 'INV-2024-001',
      customer: 'Acme Corporation',
      issueDate: '2024-10-01',
      dueDate: '2024-10-31',
      total: 15000,
      paidAmount: 15000,
      balance: 0,
      status: 'paid',
    },
    {
      key: '2',
      id: 'INV-002',
      invoiceNumber: 'INV-2024-002',
      customer: 'TechStart Inc.',
      issueDate: '2024-10-15',
      dueDate: '2024-11-15',
      total: 8500,
      paidAmount: 0,
      balance: 8500,
      status: 'sent',
    },
    {
      key: '3',
      id: 'INV-003',
      invoiceNumber: 'INV-2024-003',
      customer: 'Global Solutions',
      issueDate: '2024-09-20',
      dueDate: '2024-10-20',
      total: 12000,
      paidAmount: 0,
      balance: 12000,
      status: 'overdue',
    },
    {
      key: '4',
      id: 'INV-004',
      invoiceNumber: 'INV-2024-004',
      customer: 'Design Studio',
      issueDate: '2024-10-25',
      dueDate: '2024-11-25',
      total: 6200,
      paidAmount: 0,
      balance: 6200,
      status: 'draft',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'default',
      sent: 'blue',
      paid: 'success',
      overdue: 'error',
      cancelled: 'warning',
    };
    return colors[status] || 'default';
  };

  const getActionMenu = (record: any): MenuProps['items'] => [
    {
      key: 'view',
      icon: <Eye className="w-4 h-4" />,
      label: 'View',
      onClick: () => router.push(`/invoices/${record.id}`),
    },
    {
      key: 'edit',
      icon: <Edit className="w-4 h-4" />,
      label: 'Edit',
      onClick: () => router.push(`/invoices/${record.id}/edit`),
    },
    {
      type: 'divider',
    },
    {
      key: 'delete',
      icon: <Trash2 className="w-4 h-4" />,
      label: 'Delete',
      danger: true,
    },
  ];

  const columns = [
    {
      title: 'Invoice Number',
      dataIndex: 'invoiceNumber',
      key: 'invoiceNumber',
      render: (text: string) => (
        <span className="font-medium text-teal-600">{text}</span>
      ),
    },
    {
      title: 'Customer',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: 'Issue Date',
      dataIndex: 'issueDate',
      key: 'issueDate',
      render: (date: string) => formatDate(date),
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (date: string) => formatDate(date),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      render: (amount: number) => (
        <span className="font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      render: (amount: number) => (
        <span className="font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Dropdown menu={{ items: getActionMenu(record) }} trigger={['click']}>
          <Button type="text" icon={<MoreVertical className="w-4 h-4" />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Invoices</h1>
            <p className="text-gray-600">Manage your invoices and payments</p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            className="bg-teal-600 hover:bg-teal-700"
            onClick={() => router.push('/invoices/new')}
          >
            Create Invoice
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              placeholder="Search invoices..."
              prefix={<Search className="w-4 h-4 text-gray-400" />}
              className="md:w-64"
            />
            <Select
              placeholder="Status"
              className="md:w-40"
              allowClear
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'sent', label: 'Sent' },
                { value: 'paid', label: 'Paid' },
                { value: 'overdue', label: 'Overdue' },
                { value: 'cancelled', label: 'Cancelled' },
              ]}
            />
            <Select
              placeholder="Date Range"
              className="md:w-40"
              allowClear
              options={[
                { value: 'today', label: 'Today' },
                { value: 'week', label: 'This Week' },
                { value: 'month', label: 'This Month' },
                { value: 'year', label: 'This Year' },
              ]}
            />
            <Button icon={<Filter className="w-4 h-4" />}>More Filters</Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Total Invoices</p>
              <h3 className="text-2xl font-bold text-gray-800">{invoices.length}</h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Paid</p>
              <h3 className="text-2xl font-bold text-green-600">
                {formatCurrency(
                  invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.total, 0),
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Pending</p>
              <h3 className="text-2xl font-bold text-blue-600">
                {formatCurrency(
                  invoices.filter((i) => i.status === 'sent').reduce((sum, i) => sum + i.total, 0),
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Overdue</p>
              <h3 className="text-2xl font-bold text-red-600">
                {formatCurrency(
                  invoices.filter((i) => i.status === 'overdue').reduce((sum, i) => sum + i.total, 0),
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={invoices}
            loading={loading}
            pagination={{
              total: invoices.length,
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }}
          />
        </Card>
      </div>
    </MainLayout>
  );
};

export default InvoicesPage;
