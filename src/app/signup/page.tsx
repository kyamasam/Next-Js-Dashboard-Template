'use client';

import React, { useState } from 'react';
import { Form, Input, Button, Divider, message } from 'antd';
import { Mail, Lock, User, Chrome } from 'lucide-react';
import { useAuthStore } from '../store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';

const SignupPage = () => {
  const [loading, setLoading] = useState(false);
  const { signup, googleLogin, quickbooksLogin } = useAuthStore();
  const router = useRouter();

  // Redirect if already authenticated
  useAuth(false);

  const onFinish = async (values: any) => {
    if (values.password !== values.confirmPassword) {
      message.error('Passwords do not match!');
      return;
    }

    setLoading(true);
    try {
      await signup({
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
        firstName: values.firstName,
        lastName: values.lastName,
      });
      message.success('Account created successfully!');
      router.push('/onboarding');
    } catch (error: any) {
      message.error(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await googleLogin();
      message.success('Google login successful!');
      router.push('/onboarding');
    } catch (error: any) {
      message.error(error.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickBooksLogin = async () => {
    setLoading(true);
    try {
      await quickbooksLogin();
      message.success('QuickBooks login successful!');
      router.push('/onboarding');
    } catch (error: any) {
      message.error(error.message || 'QuickBooks login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-gray-50 py-12">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
          <p className="text-gray-600">Sign up to get started</p>
        </div>

        <Form
          name="signup"
          onFinish={onFinish}
          layout="vertical"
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
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input
              prefix={<Mail className="w-4 h-4 text-gray-400" />}
              placeholder="your@email.com"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please input your password!' },
              { min: 8, message: 'Password must be at least 8 characters!' },
            ]}
          >
            <Input.Password
              prefix={<Lock className="w-4 h-4 text-gray-400" />}
              placeholder="Create a password"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<Lock className="w-4 h-4 text-gray-400" />}
              placeholder="Confirm your password"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              className="w-full bg-teal-600 hover:bg-teal-700"
            >
              Create Account
            </Button>
          </Form.Item>
        </Form>

        <Divider>Or continue with</Divider>

        <div className="space-y-3">
          <Button
            icon={<Chrome className="w-4 h-4" />}
            onClick={handleGoogleLogin}
            loading={loading}
            size="large"
            className="w-full"
          >
            Continue with Google
          </Button>

          <Button
            onClick={handleQuickBooksLogin}
            loading={loading}
            size="large"
            className="w-full"
          >
            <div className="flex items-center justify-center">
              <span className="font-semibold">Continue with QuickBooks</span>
            </div>
          </Button>
        </div>

        <p className="text-center text-gray-600 mt-8">
          Already have an account?{' '}
          <Link href="/login" className="text-teal-600 hover:text-teal-700 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
