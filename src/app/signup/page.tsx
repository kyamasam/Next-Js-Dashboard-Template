"use client";

import { GoogleOutlined } from "@ant-design/icons";
import {
  Button,
  Col,
  ConfigProvider,
  Divider,
  Form,
  Input,
  message,
  Row,
} from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useAuthStore } from "../store";

const SignupPage = () => {
  const [loading, setLoading] = useState(false);
  const { signup, googleLogin, quickbooksLogin } = useAuthStore();
  const router = useRouter();

  // Redirect if already authenticated
  useAuth(false);

  const onFinish = async (values: any) => {
    if (values.password !== values.confirmPassword) {
      message.error("Passwords do not match!");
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
      message.success("Account created successfully!");
      router.push("/onboarding");
    } catch (error: any) {
      message.error(error.message || "Signup failed");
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
          colorPrimary: "#6C5DD3", // Nucleus Purple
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
            className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

          <div className="relative z-10 flex flex-col justify-between w-full p-12 text-white">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
                <div className="w-3 h-3 bg-white/50 rounded-full ml-1" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Sequence
              </span>
            </div>

            <div className="mb-12">
              <blockquote className="text-3xl font-semibold leading-snug mb-6">
                “The best decision we made
                <br /> for our financial health.”
              </blockquote>
              <div>
                <p className="font-bold text-lg">Marcus Chen</p>
                <p className="text-white/70 text-sm">
                  Founder, TechFlow Dynamics
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        {/* FIX: Changed overflow-scroll to overflow-y-auto and removed flex items-center from parent */}
        <div className="w-full h-screen overflow-y-auto lg:w-1/2 bg-white">
          {/* FIX: Added a wrapper with min-h-full to handle centering safely */}
          <div className="flex min-h-full items-center justify-center p-6 sm:p-12 lg:p-24">
            <div className="w-full flex flex-col max-w-[480px]">
              {/* Header */}
              <div className="text-left space-y-2 mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                  Create Account
                </h1>
                <p className="text-gray-500">
                  Join Sequence and streamline your finances.
                </p>
              </div>

              <div className="flex flex-row gap-2">
                <Button
                  block
                  size="large"
                  icon={<GoogleOutlined className="text-lg" />}
                  onClick={handleGoogleLogin}
                  loading={loading}
                  className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium"
                >
                  Sign up with Google
                </Button>

                <Button
                  block
                  size="large"
                  onClick={handleQuickBooksLogin}
                  loading={loading}
                  className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 font-medium"
                >
                  Sign up with QuickBooks
                </Button>
              </div>
              <Divider className="text-gray-400 text-xs font-medium">
                OR
              </Divider>

              <Form
                name="signup"
                onFinish={onFinish}
                layout="vertical"
                requiredMark={false}
                size="large"
                className="mt-2"
              >
                {/* First Name & Last Name Row */}
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name="firstName"
                      label={
                        <span className="font-medium text-gray-700">
                          First Name
                        </span>
                      }
                      rules={[{ required: true, message: "Required" }]}
                    >
                      <Input placeholder="John" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="lastName"
                      label={
                        <span className="font-medium text-gray-700">
                          Last Name
                        </span>
                      }
                      rules={[{ required: true, message: "Required" }]}
                    >
                      <Input placeholder="Doe" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="email"
                  label={
                    <span className="font-medium text-gray-700">Email</span>
                  }
                  rules={[
                    { required: true, message: "Please input your email!" },
                    { type: "email", message: "Invalid email format!" },
                  ]}
                >
                  <Input placeholder="alex.jordan@gmail.com" />
                </Form.Item>

                <Form.Item
                  name="password"
                  label={
                    <span className="font-medium text-gray-700">Password</span>
                  }
                  rules={[
                    { required: true, message: "Please input your password!" },
                    {
                      min: 8,
                      message: "Password must be at least 8 characters!",
                    },
                  ]}
                >
                  <Input.Password placeholder="Create a password" />
                </Form.Item>

                <Form.Item
                  name="confirmPassword"
                  label={
                    <span className="font-medium text-gray-700">
                      Confirm Password
                    </span>
                  }
                  dependencies={["password"]}
                  rules={[
                    {
                      required: true,
                      message: "Please confirm your password!",
                    },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("password") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error("Passwords do not match!")
                        );
                      },
                    }),
                  ]}
                >
                  <Input.Password placeholder="Confirm your password" />
                </Form.Item>

                <Form.Item className="mb-4 pt-2">
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    className="shadow-lg shadow-indigo-200"
                  >
                    Create Account
                  </Button>
                </Form.Item>
              </Form>

              <div className="text-center mt-8">
                <span className="text-gray-500">Already have an account? </span>
                <Link
                  href="/login"
                  className="text-[#6C5DD3] font-bold hover:underline"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default SignupPage;
