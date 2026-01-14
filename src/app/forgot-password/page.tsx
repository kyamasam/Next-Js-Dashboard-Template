"use client";
import Image from 'next/image';

import { useDashboardConfigStore } from "@/store";
import { ArrowLeftOutlined } from "@ant-design/icons";
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  message,
} from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ForgotPasswordPage = () => {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { dashboardName, dashboardTagline, dashboardLogo } = useDashboardConfigStore();
  const router = useRouter();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // TODO: Implement actual forgot password API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      message.success("Password reset link sent to your email!");
      setEmailSent(true);
    } catch (error: any) {
      message.error(error.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#6C5DD3",
          borderRadius: 12,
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
                  width={40}
                  height={40}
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
                "Security and ease of use,
                <br /> perfectly balanced."
              </blockquote>
              <div>
                <p className="font-bold text-lg">Sarah Mitchell</p>
                <p className="text-white/70 text-sm">
                  Security Officer, DataFlow Inc
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Forgot Password Form */}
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

            {!emailSent ? (
              <>
                {/* Header */}
                <div className="text-left space-y-1 sm:space-y-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    Forgot Password?
                  </h1>
                  <p className="text-sm sm:text-base text-gray-500">
                    No worries! Enter your email and we'll send you reset instructions.
                  </p>
                </div>

                <Form
                  name="forgotPassword"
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

                  <Form.Item className="mb-4">
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={loading}
                      block
                      className="shadow-lg shadow-indigo-200 text-sm sm:text-base"
                    >
                      Send Reset Link
                    </Button>
                  </Form.Item>
                </Form>

                <div className="text-center mt-6 sm:mt-8">
                  <Link
                    href="/login"
                    className="text-gray-600 hover:text-gray-900 text-sm sm:text-base inline-flex items-center gap-2"
                  >
                    <ArrowLeftOutlined className="text-xs" />
                    Back to Login
                  </Link>
                </div>
              </>
            ) : (
              <>
                {/* Success State */}
                <div className="text-center space-y-4 sm:space-y-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      Check Your Email
                    </h1>
                    <p className="text-sm sm:text-base text-gray-500 px-4">
                      We've sent a password reset link to your email address. Please check your inbox.
                    </p>
                  </div>

                  <div className="pt-4">
                    <Button
                      type="primary"
                      size="large"
                      block
                      onClick={() => router.push("/login")}
                      className="shadow-lg shadow-indigo-200 text-sm sm:text-base"
                    >
                      Back to Login
                    </Button>
                  </div>

                  <div className="text-center mt-6">
                    <p className="text-sm text-gray-500">
                      Didn't receive the email?{" "}
                      <button
                        onClick={() => setEmailSent(false)}
                        className="text-[#6C5DD3] font-semibold hover:underline"
                      >
                        Try again
                      </button>
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default ForgotPasswordPage;
