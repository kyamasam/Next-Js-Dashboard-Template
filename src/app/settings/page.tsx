'use client';

import React, { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Select, Switch, Divider, message } from 'antd';
import { Building2, Mail, Phone, MapPin, DollarSign, User, Bell, Lock } from 'lucide-react';
import { MainLayout } from '../components';
import { useUIStore, useCompanyStore, useAuthStore } from '../store';
import { useAuth } from '../hooks/useAuth';

const { TextArea } = Input;

const SettingsPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const { company, updateCompany } = useCompanyStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [companyForm] = Form.useForm();
  const [profileForm] = Form.useForm();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: 'Settings' }]);
  }, [setBreadcrumbs]);

  // Initialize form with company data
  useEffect(() => {
    if (company) {
      companyForm.setFieldsValue(company);
    }
  }, [company, companyForm]);

  // Initialize profile form with user data
  useEffect(() => {
    if (user) {
      profileForm.setFieldsValue(user);
    }
  }, [user, profileForm]);

  const handleCompanyUpdate = async (values: any) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      updateCompany(values);
      message.success('Company settings updated successfully!');
    } catch (error) {
      message.error('Failed to update company settings');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (values: any) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success('Profile updated successfully!');
    } catch (error) {
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-600">Manage your account and company settings</p>
        </div>

        {/* Profile Settings */}
        <Card title="Profile Settings">
          <Form
            form={profileForm}
            layout="vertical"
            onFinish={handleProfileUpdate}
            requiredMark={false}
          >
            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input
                  prefix={<User className="w-4 h-4 text-gray-400" />}
                  placeholder="John"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input
                  prefix={<User className="w-4 h-4 text-gray-400" />}
                  placeholder="Doe"
                  size="large"
                />
              </Form.Item>
            </div>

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
                placeholder="john@example.com"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="bg-teal-600 hover:bg-teal-700"
              >
                Update Profile
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Company Settings */}
        <Card title="Company Information">
          <Form
            form={companyForm}
            layout="vertical"
            onFinish={handleCompanyUpdate}
            requiredMark={false}
          >
            <Form.Item
              name="name"
              label="Company Name"
              rules={[{ required: true, message: 'Required' }]}
            >
              <Input
                prefix={<Building2 className="w-4 h-4 text-gray-400" />}
                placeholder="Acme Inc."
                size="large"
              />
            </Form.Item>

            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="email"
                label="Company Email"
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
              rules={[{ required: true, message: 'Required' }]}
            >
              <TextArea
                placeholder="Street address"
                rows={2}
              />
            </Form.Item>

            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="city"
                label="City"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input placeholder="New York" size="large" />
              </Form.Item>

              <Form.Item
                name="state"
                label="State/Province"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input placeholder="NY" size="large" />
              </Form.Item>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="zipCode"
                label="ZIP/Postal Code"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Input placeholder="10001" size="large" />
              </Form.Item>

              <Form.Item
                name="country"
                label="Country"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Select placeholder="Select country" size="large">
                  <Select.Option value="US">United States</Select.Option>
                  <Select.Option value="CA">Canada</Select.Option>
                  <Select.Option value="GB">United Kingdom</Select.Option>
                  <Select.Option value="AU">Australia</Select.Option>
                  <Select.Option value="DE">Germany</Select.Option>
                  <Select.Option value="FR">France</Select.Option>
                </Select>
              </Form.Item>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                name="taxId"
                label="Tax ID"
              >
                <Input placeholder="XX-XXXXXXX" size="large" />
              </Form.Item>

              <Form.Item
                name="currency"
                label="Currency"
                rules={[{ required: true, message: 'Required' }]}
              >
                <Select placeholder="Select currency" size="large">
                  <Select.Option value="USD">USD - US Dollar</Select.Option>
                  <Select.Option value="EUR">EUR - Euro</Select.Option>
                  <Select.Option value="GBP">GBP - British Pound</Select.Option>
                  <Select.Option value="CAD">CAD - Canadian Dollar</Select.Option>
                </Select>
              </Form.Item>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="bg-teal-600 hover:bg-teal-700"
              >
                Update Company Info
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Notification Settings */}
        <Card title="Notification Preferences">
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-800">Email Notifications</p>
                <p className="text-sm text-gray-500">Receive email updates about your invoices</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <p className="font-medium text-gray-800">Payment Reminders</p>
                <p className="text-sm text-gray-500">Send reminders for overdue payments</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-800">Monthly Reports</p>
                <p className="text-sm text-gray-500">Receive monthly financial reports</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card title="Security">
          <Button
            icon={<Lock className="w-4 h-4" />}
            size="large"
          >
            Change Password
          </Button>
        </Card>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
