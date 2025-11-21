'use client';

import React, { useState } from 'react';
import { Form, Input, Button, Select, Steps, message } from 'antd';
import { Building2, Mail, Phone, MapPin, DollarSign } from 'lucide-react';
import { useCompanyStore } from '../store';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';

const { Step } = Steps;
const { TextArea } = Input;

const OnboardingPage = () => {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const { completeOnboarding, isOnboarded } = useCompanyStore();
  const router = useRouter();

  // Ensure user is authenticated
  useAuth(true);

  // Redirect if already onboarded
  React.useEffect(() => {
    if (isOnboarded) {
      router.push('/dashboard');
    }
  }, [isOnboarded, router]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await completeOnboarding({
        companyName: values.companyName,
        email: values.email,
        phone: values.phone,
        address: values.address,
        city: values.city,
        state: values.state,
        zipCode: values.zipCode,
        country: values.country,
        taxId: values.taxId,
        currency: values.currency,
      });
      message.success('Company created successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      message.error(error.message || 'Failed to create company');
    } finally {
      setLoading(false);
    }
  };

  const next = async () => {
    try {
      await form.validateFields();
      setCurrentStep(currentStep + 1);
    } catch (error) {
      // Validation failed
    }
  };

  const prev = () => {
    setCurrentStep(currentStep - 1);
  };

  const steps = [
    {
      title: 'Company Info',
      content: (
        <>
          <Form.Item
            name="companyName"
            label="Company Name"
            rules={[{ required: true, message: 'Please enter your company name!' }]}
          >
            <Input
              prefix={<Building2 className="w-4 h-4 text-gray-400" />}
              placeholder="Acme Inc."
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Company Email"
            rules={[
              { required: true, message: 'Please enter your company email!' },
              { type: 'email', message: 'Please enter a valid email!' },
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
            label="Phone Number"
            rules={[{ required: true, message: 'Please enter your phone number!' }]}
          >
            <Input
              prefix={<Phone className="w-4 h-4 text-gray-400" />}
              placeholder="+1 (555) 123-4567"
              size="large"
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Address',
      content: (
        <>
          <Form.Item
            name="address"
            label="Street Address"
            rules={[{ required: true, message: 'Please enter your address!' }]}
          >
            <TextArea
              placeholder="123 Main Street"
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
        </>
      ),
    },
    {
      title: 'Business Details',
      content: (
        <>
          <Form.Item
            name="taxId"
            label="Tax ID (Optional)"
          >
            <Input
              placeholder="XX-XXXXXXX"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="currency"
            label="Default Currency"
            rules={[{ required: true, message: 'Please select a currency!' }]}
            initialValue="EUR"
          >
            <Select
              placeholder="Select currency"
              size="large"
              prefix={<DollarSign className="w-4 h-4 text-gray-400" />}
            >
              <Select.Option value="USD">USD - US Dollar</Select.Option>
              <Select.Option value="EUR">EUR - Euro</Select.Option>
              <Select.Option value="GBP">GBP - British Pound</Select.Option>
              <Select.Option value="CAD">CAD - Canadian Dollar</Select.Option>
              <Select.Option value="AUD">AUD - Australian Dollar</Select.Option>
            </Select>
          </Form.Item>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-gray-50 py-12">
      <div className="w-full max-w-2xl p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome! Let&apos;s set up your company</h1>
          <p className="text-gray-600">Complete the steps below to get started</p>
        </div>

        <Steps current={currentStep} className="mb-8">
          {steps.map((item) => (
            <Step key={item.title} title={item.title} />
          ))}
        </Steps>

        <Form
          form={form}
          name="onboarding"
          onFinish={onFinish}
          layout="vertical"
          requiredMark={false}
        >
          <div className="min-h-[400px]">
            {steps[currentStep].content}
          </div>

          <div className="flex justify-between mt-8">
            {currentStep > 0 && (
              <Button size="large" onClick={prev}>
                Previous
              </Button>
            )}
            {currentStep < steps.length - 1 && (
              <Button
                type="primary"
                size="large"
                onClick={next}
                className="ml-auto bg-teal-600 hover:bg-teal-700"
              >
                Next
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="ml-auto bg-teal-600 hover:bg-teal-700"
              >
                Complete Setup
              </Button>
            )}
          </div>
        </Form>
      </div>
    </div>
  );
};

export default OnboardingPage;
