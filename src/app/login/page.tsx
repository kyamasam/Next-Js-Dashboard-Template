'use client';

import React, { useState } from 'react';
import { Form, Input, Button, Divider, message } from 'antd';
import { Mail, Lock, Chrome } from 'lucide-react';
import { useAuthStore } from '../store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const { login, googleLogin, quickbooksLogin } = useAuthStore();
  const router = useRouter();

  // Redirect if already authenticated
  useAuth(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await login({
        email: values.email,
        password: values.password,
      });
      message.success('Login successful!');
      router.push('/onboarding');
    } catch (error: any) {
      message.error(error.message || 'Login failed');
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          requiredMark={false}
        >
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
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<Lock className="w-4 h-4 text-gray-400" />}
              placeholder="Enter your password"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <div className="flex items-center justify-between mb-4">
              <Link
                href="/forgot-password"
                className="text-sm text-teal-600 hover:text-teal-700"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              className="w-full bg-teal-600 hover:bg-teal-700"
            >
              Sign In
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
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-teal-600 hover:text-teal-700 font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
