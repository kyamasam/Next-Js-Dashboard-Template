'use client';

import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Tag, Modal, Form, Input, InputNumber, Space, Dropdown, Switch, message } from 'antd';
import { Plus, MoreVertical, Edit, Trash2, Receipt } from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore } from '../store';
import { useAuth } from '../hooks/useAuth';
import type { MenuProps } from 'antd';

const TaxManagementPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Tax Management' }]);
  }, [setBreadcrumbs]);

  // Mock data
  const taxRates = [
    {
      key: '1',
      id: 'TAX-001',
      name: 'Standard VAT',
      rate: 20,
      description: 'Standard VAT rate for most goods and services',
      isDefault: true,
      status: 'active',
    },
    {
      key: '2',
      id: 'TAX-002',
      name: 'Reduced VAT',
      rate: 5,
      description: 'Reduced VAT rate for specific goods',
      isDefault: false,
      status: 'active',
    },
    {
      key: '3',
      id: 'TAX-003',
      name: 'Zero Rate',
      rate: 0,
      description: 'Zero-rated goods and services',
      isDefault: false,
      status: 'active',
    },
    {
      key: '4',
      id: 'TAX-004',
      name: 'EU VAT',
      rate: 19,
      description: 'VAT rate for EU transactions',
      isDefault: false,
      status: 'inactive',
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
      message.success('Tax rate created successfully!');
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to create tax rate');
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
      key: 'set-default',
      label: 'Set as Default',
      disabled: record.isDefault,
    },
    {
      type: 'divider',
    },
    {
      key: 'delete',
      icon: <Trash2 className="w-4 h-4" />,
      label: 'Delete',
      danger: true,
      disabled: record.isDefault,
    },
  ];

  const columns = [
    {
      title: 'Tax Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div>
          <div className="font-medium text-gray-800 flex items-center space-x-2">
            <span>{text}</span>
            {record.isDefault && (
              <Tag color="blue" className="text-xs">DEFAULT</Tag>
            )}
          </div>
          <div className="text-sm text-gray-500">{record.description}</div>
        </div>
      ),
    },
    {
      title: 'Rate',
      dataIndex: 'rate',
      key: 'rate',
      render: (rate: number) => (
        <span className="font-semibold text-teal-600 text-lg">{rate}%</span>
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
            <h1 className="text-2xl font-bold text-gray-800">Tax Management</h1>
            <p className="text-gray-600">Manage tax rates and settings</p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            className="bg-teal-600 hover:bg-teal-700"
            onClick={showModal}
          >
            Add Tax Rate
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Tax Rates</p>
                <h3 className="text-2xl font-bold text-gray-800">{taxRates.length}</h3>
              </div>
              <div className="p-3 bg-teal-50 rounded-lg">
                <Receipt className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-gray-600 text-sm mb-1">Active Rates</p>
              <h3 className="text-2xl font-bold text-green-600">
                {taxRates.filter((t) => t.status === 'active').length}
              </h3>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-gray-600 text-sm mb-1">Default Rate</p>
              <h3 className="text-2xl font-bold text-teal-600">
                {taxRates.find((t) => t.isDefault)?.rate}%
              </h3>
            </div>
          </Card>
        </div>

        {/* Tax Settings */}
        <Card title="Tax Settings">
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-800">Enable Tax Calculation</p>
                <p className="text-sm text-gray-500">Automatically calculate taxes on invoices</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-800">Show Tax on Invoices</p>
                <p className="text-sm text-gray-500">Display tax breakdown on invoice documents</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-800">Compound Tax Calculation</p>
                <p className="text-sm text-gray-500">Apply compound tax calculations</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={taxRates}
            loading={loading}
            pagination={{
              total: taxRates.length,
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }}
          />
        </Card>
      </div>

      {/* Add Tax Rate Modal */}
      <Modal
        title="Add New Tax Rate"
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
            label="Tax Name"
            rules={[{ required: true, message: 'Please enter tax name' }]}
          >
            <Input placeholder="Standard VAT" size="large" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea
              placeholder="Description of this tax rate"
              rows={3}
            />
          </Form.Item>

          <Form.Item
            name="rate"
            label="Tax Rate (%)"
            rules={[{ required: true, message: 'Please enter tax rate' }]}
          >
            <InputNumber
              placeholder="20"
              size="large"
              className="w-full"
              min={0}
              max={100}
              precision={2}
            />
          </Form.Item>

          <Form.Item
            name="isDefault"
            label="Set as Default"
            valuePropName="checked"
          >
            <Switch />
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
                Add Tax Rate
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </MainLayout>
  );
};

export default TaxManagementPage;
