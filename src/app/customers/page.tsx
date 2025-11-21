'use client';

import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Tag, Input, Modal, Form, Space, Dropdown, message } from 'antd';
import { Plus, Search, Mail, Phone, MapPin, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore } from '../store';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/format';
import type { MenuProps } from 'antd';

const CustomersPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Customers' }]);
  }, [setBreadcrumbs]);

  // Mock data
  const customers = [
    {
      key: '1',
      id: 'CUST-001',
      name: 'Acme Corporation',
      email: 'contact@acme.com',
      phone: '+1 (555) 123-4567',
      address: '123 Business St, New York, NY 10001',
      status: 'active',
      totalInvoiced: 45000,
      totalPaid: 40000,
      balance: 5000,
    },
    {
      key: '2',
      id: 'CUST-002',
      name: 'TechStart Inc.',
      email: 'info@techstart.com',
      phone: '+1 (555) 234-5678',
      address: '456 Tech Ave, San Francisco, CA 94102',
      status: 'active',
      totalInvoiced: 28500,
      totalPaid: 28500,
      balance: 0,
    },
    {
      key: '3',
      id: 'CUST-003',
      name: 'Global Solutions',
      email: 'hello@global.com',
      phone: '+1 (555) 345-6789',
      address: '789 Global Rd, Boston, MA 02101',
      status: 'active',
      totalInvoiced: 62000,
      totalPaid: 50000,
      balance: 12000,
    },
    {
      key: '4',
      id: 'CUST-004',
      name: 'Design Studio',
      email: 'studio@design.com',
      phone: '+1 (555) 456-7890',
      address: '321 Creative Ln, Austin, TX 78701',
      status: 'inactive',
      totalInvoiced: 12200,
      totalPaid: 12200,
      balance: 0,
    },
  ];

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success('Customer created successfully!');
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to create customer');
    } finally {
      setLoading(false);
    }
  };

  const getActionMenu = (record: any): MenuProps['items'] => [
    {
      key: 'edit',
      icon: <Edit className="w-4 h-4" />,
      label: 'Edit',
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
      title: 'Customer',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div>
          <div className="font-medium text-gray-800">{text}</div>
          <div className="text-sm text-gray-500 flex items-center space-x-1">
            <Mail className="w-3 h-3" />
            <span>{record.email}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Contact',
      dataIndex: 'phone',
      key: 'phone',
      render: (text: string, record: any) => (
        <div>
          <div className="flex items-center space-x-1 mb-1">
            <Phone className="w-3 h-3 text-gray-500" />
            <span className="text-sm">{text}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3 text-gray-500" />
            <span className="text-xs text-gray-500">{record.address}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Total Invoiced',
      dataIndex: 'totalInvoiced',
      key: 'totalInvoiced',
      render: (amount: number) => (
        <span className="font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Total Paid',
      dataIndex: 'totalPaid',
      key: 'totalPaid',
      render: (amount: number) => (
        <span className="text-green-600 font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      render: (amount: number) => (
        <span className={`font-semibold ${amount > 0 ? 'text-red-600' : 'text-gray-600'}`}>
          {formatCurrency(amount, 'EUR')}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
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
            <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
            <p className="text-gray-600">Manage your customer database</p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            className="bg-teal-600 hover:bg-teal-700"
            onClick={showModal}
          >
            Add Customer
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Total Customers</p>
              <h3 className="text-2xl font-bold text-gray-800">{customers.length}</h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Active</p>
              <h3 className="text-2xl font-bold text-green-600">
                {customers.filter((c) => c.status === 'active').length}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
              <h3 className="text-xl font-bold text-teal-600">
                {formatCurrency(
                  customers.reduce((sum, c) => sum + c.totalPaid, 0),
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Outstanding</p>
              <h3 className="text-xl font-bold text-red-600">
                {formatCurrency(
                  customers.reduce((sum, c) => sum + c.balance, 0),
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <Input
            placeholder="Search customers..."
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            className="max-w-md"
          />
        </Card>

        {/* Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={customers}
            loading={loading}
            pagination={{
              total: customers.length,
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }}
          />
        </Card>
      </div>

      {/* Add Customer Modal */}
      <Modal
        title="Add New Customer"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            name="name"
            label="Customer Name"
            rules={[{ required: true, message: 'Please enter customer name' }]}
          >
            <Input placeholder="Acme Corporation" size="large" />
          </Form.Item>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Required' },
                { type: 'email', message: 'Invalid email' },
              ]}
            >
              <Input
                prefix={<Mail className="w-4 h-4 text-gray-400" />}
                placeholder="contact@acme.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input
                prefix={<Phone className="w-4 h-4 text-gray-400" />}
                placeholder="+1 (555) 123-4567"
                size="large"
              />
            </Form.Item>
          </div>

          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: 'Please enter address' }]}
          >
            <Input.TextArea
              placeholder="123 Business St, New York, NY 10001"
              rows={3}
            />
          </Form.Item>

          <Form.Item className="mb-0">
            <Space className="w-full justify-end">
              <Button onClick={handleCancel}>Cancel</Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="bg-teal-600 hover:bg-teal-700"
              >
                Add Customer
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </MainLayout>
  );
};

export default CustomersPage;
