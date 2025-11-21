"use client";

import type { MenuProps, TableProps } from "antd";
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Dropdown,
  Input,
  Row,
  Select,
  Space,
  Table,
  Tag,
  theme,
  Typography,
} from "antd";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Clock,
  Edit,
  Eye,
  FileText,
  Filter,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { MainLayout } from "../components";
import { useAuth } from "../hooks/useAuth";
import { useUIStore } from "../store";
import { formatCurrency, formatDate } from "../utils/format";

const { Title, Text } = Typography;
const { Option } = Select;

// --- Theme Constants ---
const COLORS = {
  primary: "#6C5DD3",
  success: "#22C55E", // Green-500
  warning: "#F59E0B", // Amber-500
  error: "#EF4444", // Red-500
  info: "#3B82F6", // Blue-500
  background: "#F4F7FE",
};

// --- Types ---
interface InvoiceType {
  key: string;
  id: string;
  invoiceNumber: string;
  customer: string;
  issueDate: string;
  dueDate: string;
  total: number;
  paidAmount: number;
  balance: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
}

const InvoicesPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { token } = theme.useToken();

  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: "Invoices" }]);
  }, [setBreadcrumbs]);

  // Mock data
  const invoices: InvoiceType[] = [
    {
      key: "1",
      id: "INV-001",
      invoiceNumber: "INV-2024-001",
      customer: "Acme Corporation",
      issueDate: "2024-10-01",
      dueDate: "2024-10-31",
      total: 15000,
      paidAmount: 15000,
      balance: 0,
      status: "paid",
    },
    {
      key: "2",
      id: "INV-002",
      invoiceNumber: "INV-2024-002",
      customer: "TechStart Inc.",
      issueDate: "2024-10-15",
      dueDate: "2024-11-15",
      total: 8500,
      paidAmount: 0,
      balance: 8500,
      status: "sent",
    },
    {
      key: "3",
      id: "INV-003",
      invoiceNumber: "INV-2024-003",
      customer: "Global Solutions",
      issueDate: "2024-09-20",
      dueDate: "2024-10-20",
      total: 12000,
      paidAmount: 0,
      balance: 12000,
      status: "overdue",
    },
    {
      key: "4",
      id: "INV-004",
      invoiceNumber: "INV-2024-004",
      customer: "Design Studio",
      issueDate: "2024-10-25",
      dueDate: "2024-11-25",
      total: 6200,
      paidAmount: 0,
      balance: 6200,
      status: "draft",
    },
  ];

  // Helper: Map status to Antd/Theme colors
  const getStatusTag = (status: string) => {
    const config: Record<string, { color: string; icon?: React.ReactNode }> = {
      draft: {
        color: "default",
        icon: <FileText size={12} className="mr-1" />,
      },
      sent: {
        color: "processing",
        icon: <ArrowRight size={12} className="mr-1" />,
      },
      paid: {
        color: "success",
        icon: <CheckCircle size={12} className="mr-1" />,
      },
      overdue: {
        color: "error",
        icon: <AlertCircle size={12} className="mr-1" />,
      },
      cancelled: { color: "warning" },
    };

    const { color, icon } = config[status] || { color: "default" };

    return (
      <Tag
        color={color}
        className="rounded-full px-3 py-0.5 flex items-center w-fit justify-center border-0 font-medium"
      >
        {icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Tag>
    );
  };

  // Helper: Row Actions Menu
  const getActionMenu = (record: InvoiceType): MenuProps["items"] => [
    {
      key: "view",
      icon: <Eye size={16} />,
      label: "View Details",
      onClick: () => router.push(`/invoices/${record.id}`),
    },
    {
      key: "edit",
      icon: <Edit size={16} />,
      label: "Edit Invoice",
      onClick: () => router.push(`/invoices/${record.id}/edit`),
    },
    { type: "divider" },
    {
      key: "delete",
      icon: <Trash2 size={16} />,
      label: "Delete",
      danger: true,
    },
  ];

  // Table Columns
  const columns: TableProps<InvoiceType>["columns"] = [
    {
      title: "Invoice Number",
      dataIndex: "invoiceNumber",
      key: "invoiceNumber",
      render: (text) => (
        <span
          className="font-bold text-[#6C5DD3] hover:underline cursor-pointer"
          onClick={() => {}}
        >
          {text}
        </span>
      ),
      sorter: (a, b) => a.invoiceNumber.localeCompare(b.invoiceNumber),
    },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      render: (text) => (
        <span className="font-medium text-gray-700">{text}</span>
      ),
      sorter: (a, b) => a.customer.localeCompare(b.customer),
    },
    {
      title: "Issue Date",
      dataIndex: "issueDate",
      key: "issueDate",
      render: (date) => (
        <span className="text-gray-500">{formatDate(date)}</span>
      ),
      responsive: ["md"],
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      render: (date) => (
        <span className="text-gray-500">{formatDate(date)}</span>
      ),
      responsive: ["lg"],
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      align: "right",
      render: (amount) => <Text strong>{formatCurrency(amount, "EUR")}</Text>,
      sorter: (a, b) => a.total - b.total,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => getStatusTag(status),
      filters: [
        { text: "Paid", value: "paid" },
        { text: "Overdue", value: "overdue" },
        { text: "Sent", value: "sent" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "",
      key: "actions",
      width: 50,
      render: (_, record) => (
        <Dropdown menu={{ items: getActionMenu(record) }} trigger={["click"]}>
          <Button
            type="text"
            icon={<MoreHorizontal size={18} className="text-gray-400" />}
          />
        </Dropdown>
      ),
    },
  ];

  // Stats Calculation
  const stats = {
    total: invoices.length,
    paid: invoices
      .filter((i) => i.status === "paid")
      .reduce((sum, i) => sum + i.total, 0),
    pending: invoices
      .filter((i) => i.status === "sent")
      .reduce((sum, i) => sum + i.total, 0),
    overdue: invoices
      .filter((i) => i.status === "overdue")
      .reduce((sum, i) => sum + i.total, 0),
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: COLORS.primary,
          borderRadius: 12,
          fontFamily: "inherit",
        },
        components: {
          Button: {
            controlHeightLG: 48,
            fontWeight: 600,
          },
          Input: {
            controlHeightLG: 48,
            colorBorder: "#E2E8F0",
            activeBorderColor: COLORS.primary,
          },
          Select: {
            controlHeightLG: 48,
          },
          Table: {
            headerBg: "#FAFAFA",
            headerColor: "#64748B",
            headerSplitColor: "transparent",
            fontWeightStrong: 500,
          },
          Card: {
            borderless: true, // Use shadow instead of border for cleaner look
            boxShadowTertiary: "0 4px 20px rgba(0,0,0,0.03)",
          },
        },
      }}
    >
      <MainLayout>
        <Space
          direction="vertical"
          size="large"
          className="w-full max-w-[1600px] mx-auto"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <Title level={2} style={{ margin: 0, color: "#111827" }}>
                Invoices
              </Title>
              <Text type="secondary">
                Manage your billing and view payment statuses.
              </Text>
            </div>
            <div className="flex gap-3">
              <Button
                size="large"
                className="bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:text-gray-800"
              >
                Export
              </Button>
              <Button
                type="primary"
                icon={<Plus size={18} />}
                size="large"
                className="shadow-lg shadow-indigo-200"
                onClick={() => router.push("/invoices/new")}
              >
                Create Invoice
              </Button>
            </div>
          </div>

          {/* Statistics Cards */}
          <Row gutter={[20, 20]}>
            <Col xs={24} sm={12} md={6}>
              <Card className="hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#F4F2FF] text-[#6C5DD3]">
                    <FileText size={24} />
                  </div>
                  <div>
                    <Text
                      type="secondary"
                      className="text-xs font-semibold uppercase tracking-wider"
                    >
                      Total Invoices
                    </Text>
                    <div className="text-2xl font-bold text-gray-800">
                      {stats.total}
                    </div>
                  </div>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-green-50 text-green-600">
                    <CheckCircle size={24} />
                  </div>
                  <div>
                    <Text
                      type="secondary"
                      className="text-xs font-semibold uppercase tracking-wider"
                    >
                      Paid Amount
                    </Text>
                    <div className="text-2xl font-bold text-gray-800">
                      {formatCurrency(stats.paid, "EUR")}
                    </div>
                  </div>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <Text
                      type="secondary"
                      className="text-xs font-semibold uppercase tracking-wider"
                    >
                      Pending
                    </Text>
                    <div className="text-2xl font-bold text-gray-800">
                      {formatCurrency(stats.pending, "EUR")}
                    </div>
                  </div>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-red-50 text-red-500">
                    <AlertCircle size={24} />
                  </div>
                  <div>
                    <Text
                      type="secondary"
                      className="text-xs font-semibold uppercase tracking-wider"
                    >
                      Overdue
                    </Text>
                    <div className="text-2xl font-bold text-gray-800">
                      {formatCurrency(stats.overdue, "EUR")}
                    </div>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>

          {/* Content Area */}
          <Card bodyStyle={{ padding: "24px" }} className="shadow-sm">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Input
                size="large"
                placeholder="Search by invoice number or customer..."
                prefix={<Search size={18} className="text-gray-400 mr-2" />}
                className="md:w-80"
                allowClear
              />
              <Select
                size="large"
                placeholder="Filter by Status"
                className="md:w-48"
                allowClear
              >
                <Option value="draft">Draft</Option>
                <Option value="sent">Sent</Option>
                <Option value="paid">Paid</Option>
                <Option value="overdue">Overdue</Option>
              </Select>
              <Select
                size="large"
                placeholder="Time Period"
                className="md:w-48"
                defaultValue="all"
              >
                <Option value="all">All Time</Option>
                <Option value="month">This Month</Option>
                <Option value="year">This Year</Option>
              </Select>
              <Button
                size="large"
                icon={<Filter size={18} />}
                className="ml-auto text-gray-500"
              >
                Filters
              </Button>
            </div>

            {/* Table */}
            <Table
              columns={columns}
              dataSource={invoices}
              loading={loading}
              scroll={{ x: 800 }}
              rowClassName="hover:bg-gray-50 transition-colors"
              pagination={{
                total: invoices.length,
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total) => (
                  <span className="text-gray-500">
                    Showing {total} invoices
                  </span>
                ),
              }}
            />
          </Card>
        </Space>
      </MainLayout>
    </ConfigProvider>
  );
};

export default InvoicesPage;
