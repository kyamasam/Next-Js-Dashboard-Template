"use client";
import Image from "next/image";

import { useAuth } from "@/hooks/useAuth";
import { useCompanyStore, useDashboardConfigStore } from "@/store";
import {
  AutoComplete,
  Button,
  ConfigProvider,
  Form,
  Input,
  message,
  Select,
  Steps,
  Typography,
  Upload,
} from "antd";
import type { UploadChangeParam } from "antd/es/upload";
import type { RcFile, UploadFile, UploadProps } from "antd/es/upload/interface";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle,
  DollarSign,
  MapPin,
  UploadCloud,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const { Option } = Select;
const { Title, Text } = Typography;

// Mock Google Places predictions
const mockLocationPredictions = [
  { value: "Nairobi, Kenya", label: "Nairobi, Kenya" },
  { value: "Mombasa, Kenya", label: "Mombasa, Kenya" },
  { value: "Kisumu, Kenya", label: "Kisumu, Kenya" },
  { value: "London, UK", label: "London, UK" },
  { value: "New York, NY, USA", label: "New York, NY, USA" },
];

const OnboardingPage = () => {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [imageUrl, setImageUrl] = useState<string>();
  const [options, setOptions] = useState<{ value: string; label: string }[]>(
    []
  );

  const [form] = Form.useForm();
  const { completeOnboarding, isOnboarded } = useCompanyStore();
  const { dashboardName, dashboardLogo } = useDashboardConfigStore();
  const router = useRouter();

  const { isChecking } = useAuth(true);

  useEffect(() => {
    if (isOnboarded) {
      router.push("/dashboard");
    }
  }, [isOnboarded, router]);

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

  // Handle Image Upload
  const getBase64 = (img: RcFile, callback: (url: string) => void) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => callback(reader.result as string));
    reader.readAsDataURL(img);
  };

  const handleChange: UploadProps["onChange"] = (
    info: UploadChangeParam<UploadFile>
  ) => {
    if (info.file.status === "uploading") return;
    if (info.file.status === "done" || info.file.originFileObj) {
      getBase64(info.file.originFileObj as RcFile, (url) => {
        setImageUrl(url);
      });
    }
  };

  const handleLocationSearch = (value: string) => {
    if (!value) {
      setOptions([]);
    } else {
      setOptions(
        mockLocationPredictions.filter((i) =>
          i.value.toLowerCase().includes(value.toLowerCase())
        )
      );
    }
  };

  const next = async () => {
    try {
      // Validate Step 1 fields before moving
      await form.validateFields(["companyName", "location", "currency"]);
      setCurrentStep(1);
    } catch (error) {
      // Validation failed
    }
  };

  const prev = () => {
    setCurrentStep(0);
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await completeOnboarding({
        companyName: values.companyName,
        currency: values.currency,
        location: values.location,
        logo: imageUrl || null,
      });
      message.success("Company profile set up successfully!");
      router.push("/dashboard");
    } catch (error: any) {
      message.error(error.message || "Failed to setup company");
    } finally {
      setLoading(false);
    }
  };

  const uploadButton = (
    <div className="flex flex-col items-center justify-center text-gray-500 hover:text-[#6C5DD3] transition-colors">
      <div className="p-4 bg-gray-50 rounded-full mb-3 group-hover:bg-[#F4F2FF] transition-colors">
        <UploadCloud className="w-8 h-8" />
      </div>
      <div className="text-sm font-medium">Click to Upload</div>
      <div className="text-xs text-gray-400 mt-1">JPG, PNG up to 2MB</div>
    </div>
  );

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
          Select: {
            controlHeightLG: 50,
            colorBorder: "#E2E8F0",
            colorPrimaryHover: "#6C5DD3",
          },
          Steps: {
            colorPrimary: "#6C5DD3",
          },
        },
      }}
    >
      <div className="min-h-screen w-full flex bg-white overflow-hidden">
        {/* Left Side - Visuals */}
        <div className="hidden lg:flex h-screen lg:w-1/3 relative bg-gray-900">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{
              backgroundImage:
                'url("/images/testimonial-image-1.png")',
            }}
          />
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

            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-4 leading-tight">
                {currentStep === 0
                  ? "Tell us about your business."
                  : "Add your brand identity."}
              </h2>
              <p className="text-white/70 text-lg max-w-md">
                {currentStep === 0
                  ? "We need a few basic details to configure your workspace and financial settings."
                  : "Upload your logo to personalize your invoices and documents automatically."}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full h-screen overflow-y-auto lg:w-2/3 bg-white">
          <div className="flex min-h-full items-center justify-center p-6 sm:p-12 lg:p-24">
            <div className="w-full max-w-[480px]">
              <div className="mb-8">
                <Steps
                  current={currentStep}
                  size="small"
                  className="mb-8"
                  items={[{ title: "Details" }, { title: "Branding" }]}
                />

                <Title level={2} style={{ margin: 0 }}>
                  {currentStep === 0 ? "Company Profile" : "Upload Logo"}
                </Title>
                <Text type="secondary" className="text-base">
                  {currentStep === 0
                    ? "Enter your business details below."
                    : "Make your business stand out."}
                </Text>
              </div>

              <Form
                form={form}
                name="onboarding"
                onFinish={onFinish}
                layout="vertical"
                requiredMark={false}
                size="large"
                className="space-y-5"
              >
                {/* STEP 1: Company Details */}
                <div className={currentStep === 0 ? "block" : "hidden"}>
                  <Form.Item
                    name="companyName"
                    label={
                      <span className="font-medium text-gray-700">
                        Company Name
                      </span>
                    }
                    rules={[
                      {
                        required: true,
                        message: "Please enter your company name!",
                      },
                    ]}
                  >
                    <Input
                      prefix={<Building2 className="w-4 h-4 text-gray-400" />}
                      placeholder="Acme Inc."
                    />
                  </Form.Item>

                  <Form.Item
                    name="location"
                    label={
                      <span className="font-medium text-gray-700">
                        Location
                      </span>
                    }
                    rules={[
                      {
                        required: true,
                        message: "Please select your location!",
                      },
                    ]}
                    help={
                      <span className="text-xs text-gray-400">
                        Powered by Google Places
                      </span>
                    }
                  >
                    <AutoComplete
                      options={options}
                      onSearch={handleLocationSearch}
                      placeholder="Search City, State or Address"
                    >
                      <Input
                        prefix={<MapPin className="w-4 h-4 text-gray-400" />}
                      />
                    </AutoComplete>
                  </Form.Item>

                  <Form.Item
                    name="currency"
                    label={
                      <span className="font-medium text-gray-700">
                        Default Currency
                      </span>
                    }
                    rules={[
                      { required: true, message: "Please select a currency!" },
                    ]}
                    initialValue="KES"
                  >
                    <Select
                      placeholder="Select currency"
                      suffixIcon={
                        <DollarSign className="w-4 h-4 text-gray-400" />
                      }
                      options={[
                        { value: "KES", label: "KES - Kenyan Shilling" },
                        { value: "USD", label: "USD - US Dollar" },
                        { value: "EUR", label: "EUR - Euro" },
                        { value: "GBP", label: "GBP - British Pound" },
                      ]}
                    />
                  </Form.Item>
                </div>

                {/* STEP 2: Logo Upload */}
                <div className={currentStep === 1 ? "block" : "hidden"}>
                  <div className="flex justify-center py-4">
                    <Form.Item>
                      <Upload
                        name="avatar"
                        listType="picture-card"
                        className="avatar-uploader w-full"
                        showUploadList={false}
                        beforeUpload={() => false}
                        onChange={handleChange}
                        style={{
                          width: 250,
                          height: 200,
                          border: "2px dashed #E2E8F0",
                          background: "#F8FAFC",
                        }}
                      >
                        {imageUrl ? (
                          <div className="relative group w-full h-full rounded-lg overflow-hidden flex items-center justify-center">
                            <img
                              src={imageUrl}
                              alt="logo"
                              className="w-full h-full object-contain p-2"
                            />
                            <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center text-white text-sm font-medium">
                              Change Logo
                            </div>
                          </div>
                        ) : (
                          uploadButton
                        )}
                      </Upload>
                    </Form.Item>
                  </div>
                  <div className="text-center text-gray-500 text-sm mb-4">
                    This is optional. You can always add it later in settings.
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="pt-4 flex gap-4">
                  {currentStep === 1 && (
                    <Button
                      size="large"
                      onClick={prev}
                      className="flex-1 flex items-center justify-center"
                      icon={<ArrowLeft className="w-4 h-4 mr-2" />}
                    >
                      Back
                    </Button>
                  )}

                  {currentStep === 0 ? (
                    <Button
                      type="primary"
                      onClick={next}
                      size="large"
                      block
                      className="flex items-center justify-center shadow-lg shadow-indigo-200"
                    >
                      Continue <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      loading={loading}
                      className="flex-1 flex items-center justify-center shadow-lg shadow-indigo-200"
                    >
                      Complete Setup <CheckCircle className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default OnboardingPage;
