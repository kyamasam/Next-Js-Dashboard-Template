"use client";
import Image from 'next/image';

import { useAuth } from "@/hooks/useAuth";
import { useAuthStore, useDashboardConfigStore } from "@/store";
import { GoogleOutlined } from "@ant-design/icons"; // Antd icons often fit better visually, but Lucide works too
import {
  Button,
  ConfigProvider,
  Divider,
  Form,
  Input,
  message,
  Switch,
} from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const { login, googleLogin, quickbooksLogin } = useAuthStore();
  const { dashboardName, dashboardTagline, dashboardLogo } = useDashboardConfigStore();
  const router = useRouter();

  // Redirect if already authenticated
  const { isChecking } = useAuth(false);

  // Show loading state while checking authentication
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="mb-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6C5DD3] mx-auto"></div>
          </div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await login({
        email: values.email,
        password: values.password,
      });
      message.success("Login successful!");
      router.push("/onboarding");
    } catch (error: any) {
      message.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await googleLogin();
      message.success("Google login successful!");
      router.push("/onboarding");
    } catch (error: any) {
      message.error(error.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  // Preserving your original functionality
  const handleQuickBooksLogin = async () => {
    setLoading(true);
    try {
      await quickbooksLogin();
      message.success("QuickBooks login successful!");
      router.push("/onboarding");
    } catch (error: any) {
      message.error(error.message || "QuickBooks login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#6C5DD3", // The purple/indigo from the image
          borderRadius: 12, // Softer, larger border radius
          fontFamily: "inherit",
        },
        components: {
          Button: {
            controlHeightLG: 50,
            fontSizeLG: 16,
            fontWeight: 600,
          },
          Input: {
            controlHeightLG: 50,
            colorBorder: "#E2E8F0",
            activeBorderColor: "#6C5DD3",
          },
        },
      }}
    >
      <div className="min-h-screen w-full flex bg-white overflow-hidden">
        {/* Left Side - Image & Testimonial */}
        <div className="hidden lg:flex h-screen lg:w-1/2 relative bg-gray-900">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{
              backgroundImage:
                'url("/images/testimonial-image-1.png")',
            }}
          />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/30" />

          <div className="relative z-10 flex flex-col justify-between w-full p-12 text-white">
            {/* Logo Area */}
            <div className="flex items-center gap-3">

              {dashboardLogo && (
                <Image
                  src={`${dashboardLogo}`}
                  alt={`${dashboardName} logo`}
                  width={10}
                  height={10}
                  className="w-10 h-10 object-contain"
                />
              )}
              <span className="text-2xl font-bold tracking-tight">
                {dashboardName}
              </span>
            </div>

            {/* Testimonial Area */}
            <div className="mb-12">
              <blockquote className="text-3xl font-semibold leading-snug mb-6">
                “Simply all the tools that
                <br /> my team and I need.”
              </blockquote>
              <div>
                <p className="font-bold text-lg">Karen Yue</p>
                <p className="text-white/70 text-sm">
                  Director of Digital Marketing Technology
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full min-h-screen lg:h-screen lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-24 bg-white">
          <div className="w-full max-w-[420px] space-y-6 sm:space-y-8 py-8 sm:py-0">
            {/* Mobile Logo - Only visible on small screens */}
            <div className="flex lg:hidden items-center gap-3 pb-4">
              {dashboardLogo && (
                <Image
                  src={`${dashboardLogo}`}
                  alt={`${dashboardName} logo`}
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              )}
              <span className="text-xl font-bold tracking-tight text-gray-900">
                {dashboardName}
              </span>
            </div>

            {/* Header */}
            <div className="text-left space-y-1 sm:space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Welcome back to {dashboardName}
              </h1>
              <p className="text-sm sm:text-base text-gray-500">
                {dashboardTagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-2">
              <Button
                block
                size="large"
                icon={<GoogleOutlined className="text-lg" />}
                onClick={handleGoogleLogin}
                loading={loading}
                className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Continue with Google</span>
                <span className="sm:hidden">Google</span>
              </Button>

              {/* Kept QB login but styled to match the subtle theme */}
              <Button
                block
                size="large"
                onClick={handleQuickBooksLogin}
                loading={loading}
                className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Continue with QuickBooks</span>
                <span className="sm:hidden">QuickBooks</span>
              </Button>
            </div>
            <Divider className="text-gray-400 text-xs font-medium my-4 sm:my-0">OR</Divider>

            <Form
              name="login"
              onFinish={onFinish}
              layout="vertical"
              requiredMark={false}
              size="large"
              className="mt-4 sm:mt-8"
            >
              <Form.Item
                label={<span className="font-medium text-gray-700 text-sm sm:text-base">Email</span>}
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Invalid email format!" },
                ]}
              >
                <Input placeholder="alex.jordan@gmail.com" className="text-sm sm:text-base" />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Password</span>
                }
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
              >
                <Input.Password placeholder="••••••••••••" className="text-sm sm:text-base" />
              </Form.Item>

              {/* Forgot Password & Remember Me */}
              <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="flex justify-start">
                  <Link
                    href="/forgot-password"
                    className="text-[#6C5DD3] text-sm sm:text-base font-semibold hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm sm:text-base">
                    Remember sign in details
                  </span>
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Switch className="bg-gray-200" />
                  </Form.Item>
                </div>
              </div>

              <Form.Item className="mb-4">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  className="shadow-lg shadow-indigo-200 text-sm sm:text-base"
                >
                  Log in
                </Button>
              </Form.Item>
            </Form>

            <div className="text-center mt-6 sm:mt-8">
              <span className="text-gray-500 text-sm sm:text-base">Don&apos;t have an account? </span>
              <Link
                href="/signup"
                className="text-[#6C5DD3] text-sm sm:text-base font-bold hover:underline"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default LoginPage;
