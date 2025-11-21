"use client";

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
import { useAuth } from "../hooks/useAuth";
import { useAuthStore } from "../store";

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
            className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")',
            }}
          />
          {/* Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

          <div className="relative z-10 flex flex-col justify-between w-full p-12 text-white">
            {/* Logo Area */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
                <div className="w-3 h-3 bg-white/50 rounded-full ml-1" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Sequence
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
        <div className="w-full h-screen lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-white">
          <div className="w-full max-w-[420px] space-y-8">
            {/* Header */}
            <div className="text-left space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back to Sequence
              </h1>
              <p className="text-gray-500">
                Build your financial system effortlessly.
              </p>
            </div>

            <div className="flex items-center flex-row gap-2">
              <Button
                block
                size="large"
                icon={<GoogleOutlined className="text-lg" />}
                onClick={handleGoogleLogin}
                loading={loading}
                className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium"
              >
                Continue with Google
              </Button>

              {/* Kept QB login but styled to match the subtle theme */}
              <Button
                block
                size="large"
                onClick={handleQuickBooksLogin}
                loading={loading}
                className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium"
              >
                Continue with QuickBooks
              </Button>
            </div>
            <Divider className="text-gray-400 text-xs font-medium">OR</Divider>

            <Form
              name="login"
              onFinish={onFinish}
              layout="vertical"
              requiredMark={false}
              size="large"
              className="mt-8"
            >
              <Form.Item
                label={<span className="font-medium text-gray-700">Email</span>}
                name="email"
                rules={[
                  { required: true, message: "Please input your email!" },
                  { type: "email", message: "Invalid email format!" },
                ]}
              >
                <Input placeholder="alex.jordan@gmail.com" />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-medium text-gray-700">Password</span>
                }
                name="password"
                rules={[
                  { required: true, message: "Please input your password!" },
                ]}
              >
                <Input.Password placeholder="••••••••••••" />
              </Form.Item>

              {/* Forgot Password & Remember Me */}
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex justify-start">
                  <Link
                    href="/forgot-password"
                    className="text-[#6C5DD3] font-semibold hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500">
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
                  className="shadow-lg shadow-indigo-200"
                >
                  Log in
                </Button>
              </Form.Item>
            </Form>

            <div className="text-center mt-8">
              <span className="text-gray-500">Don&apos;t have an account? </span>
              <Link
                href="/signup"
                className="text-[#6C5DD3] font-bold hover:underline"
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
