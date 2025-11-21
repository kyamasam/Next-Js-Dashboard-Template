'use client';

import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Tag, Input, Modal, Form, InputNumber, Select, Space, Dropdown, message } from 'antd';
import { Plus, Search, Package, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore } from '../store';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/format';
import type { MenuProps } from 'antd';

const ProductsPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Products' }]);
  }, [setBreadcrumbs]);

  // Mock data
  const products = [
    {
      key: '1',
      id: 'PROD-001',
      name: 'Website Design',
      description: 'Custom website design and development',
      sku: 'WEB-001',
      price: 5000,
      cost: 2500,
      category: 'Services',
      unit: 'Project',
      stockQuantity: 0,
      taxable: true,
      taxRate: 20,
      status: 'active',
    },
    {
      key: '2',
      id: 'PROD-002',
      name: 'Logo Design',
      description: 'Professional logo design package',
      sku: 'LOG-001',
      price: 1200,
      cost: 600,
      category: 'Services',
      unit: 'Project',
      stockQuantity: 0,
      taxable: true,
      taxRate: 20,
      status: 'active',
    },
    {
      key: '3',
      id: 'PROD-003',
      name: 'Monthly Maintenance',
      description: 'Website maintenance and support',
      sku: 'MAINT-001',
      price: 500,
      cost: 200,
      category: 'Services',
      unit: 'Month',
      stockQuantity: 0,
      taxable: true,
      taxRate: 20,
      status: 'active',
    },
    {
      key: '4',
      id: 'PROD-004',
      name: 'Consultation Hour',
      description: 'Hourly consultation service',
      sku: 'CONS-001',
      price: 150,
      cost: 50,
      category: 'Services',
      unit: 'Hour',
      stockQuantity: 0,
      taxable: true,
      taxRate: 20,
      status: 'active',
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
      message.success('Product created successfully!');
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('Failed to create product');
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
      title: 'Product',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <div>
          <div className="font-medium text-gray-800">{text}</div>
          <div className="text-sm text-gray-500">{record.description}</div>
          <div className="text-xs text-gray-400 mt-1">SKU: {record.sku}</div>
        </div>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (amount: number) => (
        <span className="font-semibold">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Cost',
      dataIndex: 'cost',
      key: 'cost',
      render: (amount: number) => (
        <span className="text-gray-600">{formatCurrency(amount, 'EUR')}</span>
      ),
    },
    {
      title: 'Margin',
      key: 'margin',
      render: (_: any, record: any) => {
        const margin = ((record.price - record.cost) / record.price * 100).toFixed(1);
        return <span className="text-green-600 font-medium">{margin}%</span>;
      },
    },
    {
      title: 'Unit',
      dataIndex: 'unit',
      key: 'unit',
    },
    {
      title: 'Tax',
      dataIndex: 'taxRate',
      key: 'taxRate',
      render: (rate: number, record: any) => (
        record.taxable ? <span>{rate}%</span> : <span className="text-gray-400">N/A</span>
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
            <h1 className="text-2xl font-bold text-gray-800">Products</h1>
            <p className="text-gray-600">Manage your products and services</p>
          </div>
          <Button
            type="primary"
            icon={<Plus className="w-4 h-4" />}
            className="bg-teal-600 hover:bg-teal-700"
            onClick={showModal}
          >
            Add Product
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Total Products</p>
              <h3 className="text-2xl font-bold text-gray-800">{products.length}</h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Active</p>
              <h3 className="text-2xl font-bold text-green-600">
                {products.filter((p) => p.status === 'active').length}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Avg. Price</p>
              <h3 className="text-xl font-bold text-teal-600">
                {formatCurrency(
                  products.reduce((sum, p) => sum + p.price, 0) / products.length,
                  'EUR'
                )}
              </h3>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-1">Categories</p>
              <h3 className="text-2xl font-bold text-gray-800">
                {new Set(products.map((p) => p.category)).size}
              </h3>
            </div>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <Input
            placeholder="Search products..."
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            className="max-w-md"
          />
        </Card>

        {/* Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={products}
            loading={loading}
            pagination={{
              total: products.length,
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }}
          />
        </Card>
      </div>

      {/* Add Product Modal */}
      <Modal
        title="Add New Product"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            name="name"
            label="Product Name"
            rules={[{ required: true, message: 'Please enter product name' }]}
          >
            <Input placeholder="Website Design" size="large" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea
              placeholder="Product description"
              rows={3}
            />
          </Form.Item>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="sku"
              label="SKU"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input placeholder="WEB-001" size="large" />
            </Form.Item>

            <Form.Item
              name="category"
              label="Category"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Select
                placeholder="Select category"
                size="large"
                options={[
                  { value: 'Services', label: 'Services' },
                  { value: 'Products', label: 'Products' },
                  { value: 'Digital', label: 'Digital' },
                ]}
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Form.Item
              name="price"
              label="Price"
              rules={[{ required: true, message: 'Required' }]}
            >
              <InputNumber
                prefix="€"
                placeholder="0.00"
                size="large"
                className="w-full"
                min={0}
              />
            </Form.Item>

            <Form.Item
              name="cost"
              label="Cost"
            >
              <InputNumber
                prefix="€"
                placeholder="0.00"
                size="large"
                className="w-full"
                min={0}
              />
            </Form.Item>

            <Form.Item
              name="unit"
              label="Unit"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Select
                placeholder="Select unit"
                size="large"
                options={[
                  { value: 'Hour', label: 'Hour' },
                  { value: 'Day', label: 'Day' },
                  { value: 'Project', label: 'Project' },
                  { value: 'Month', label: 'Month' },
                  { value: 'Piece', label: 'Piece' },
                ]}
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="taxable"
              label="Taxable"
              initialValue={true}
            >
              <Select
                size="large"
                options={[
                  { value: true, label: 'Yes' },
                  { value: false, label: 'No' },
                ]}
              />
            </Form.Item>

            <Form.Item
              name="taxRate"
              label="Tax Rate (%)"
              initialValue={20}
            >
              <InputNumber
                placeholder="20"
                size="large"
                className="w-full"
                min={0}
                max={100}
              />
            </Form.Item>
          </div>

          <Form.Item className="mb-0">
            <Space className="w-full justify-end">
              <Button onClick={handleCancel}>Cancel</Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="bg-teal-600 hover:bg-teal-700"
              >
                Add Product
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </MainLayout>
  );
};

export default ProductsPage;
