"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Button,
  Tag,
  Input,
  Select,
  Space,
  Dropdown,
  Typography,
  Statistic,
  Row,
  Col,
  theme,
} from "antd";
import type { TableProps, MenuProps } from "antd";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import { MainLayout } from "../components";
import { useUIStore } from "../store";
import { useAuth } from "../hooks/useAuth";
import { formatCurrency, formatDate } from "../utils/format";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;
const { Option } = Select;

// Define Data Type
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

  // Ensure user is authenticated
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

  // Tag Color Mapping
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: "default",
      sent: "processing", // Antd uses 'processing' for blue
      paid: "success",
      overdue: "error",
      cancelled: "warning",
    };
    return colors[status] || "default";
  };

  // Row Actions
  const getActionMenu = (record: InvoiceType): MenuProps["items"] => [
    {
      key: "view",
      icon: <Eye size={16} />,
      label: "View",
      onClick: () => router.push(`/invoices/${record.id}`),
    },
    {
      key: "edit",
      icon: <Edit size={16} />,
      label: "Edit",
      onClick: () => router.push(`/invoices/${record.id}/edit`),
    },
    {
      type: "divider",
    },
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
        <Text
          strong
          className="text-teal-600 hover:text-teal-700 cursor-pointer"
        >
          {text}
        </Text>
      ),
      sorter: (a, b) => a.invoiceNumber.localeCompare(b.invoiceNumber),
    },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      sorter: (a, b) => a.customer.localeCompare(b.customer),
    },
    {
      title: "Issue Date",
      dataIndex: "issueDate",
      key: "issueDate",
      render: (date) => formatDate(date),
      sorter: (a, b) =>
        new Date(a.issueDate).getTime() - new Date(b.issueDate).getTime(),
      responsive: ["md"], // Hide on small screens
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      render: (date) => formatDate(date),
      sorter: (a, b) =>
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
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
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      align: "right",
      render: (amount) => (
        <Text type="secondary">{formatCurrency(amount, "EUR")}</Text>
      ),
      responsive: ["sm"],
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "center",
      render: (status) => (
        <Tag
          color={getStatusColor(status)}
          style={{ minWidth: 60, textAlign: "center" }}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
      filters: [
        { text: "Paid", value: "paid" },
        { text: "Overdue", value: "overdue" },
        { text: "Sent", value: "sent" },
        { text: "Draft", value: "draft" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Actions",
      key: "actions",
      width: 50,
      render: (_, record) => (
        <Dropdown menu={{ items: getActionMenu(record) }} trigger={["click"]}>
          <Button type="text" icon={<MoreVertical size={16} />} />
        </Dropdown>
      ),
    },
  ];

  // Calculations for Statistics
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
    <MainLayout>
      <Space direction="vertical" size="middle" className="w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Title level={2} style={{ margin: 0 }}>
              Invoices
            </Title>
            <Text type="secondary">Manage your invoices and payments</Text>
          </div>
          <Button
            type="primary"
            icon={<Plus size={16} />}
            className="bg-teal-600 hover:bg-teal-700"
            size="large"
            onClick={() => router.push("/invoices/new")}
          >
            Create Invoice
          </Button>
        </div>

        {/* Filters Bar */}
        <Card bodyStyle={{ padding: "16px" }}>
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              placeholder="Search invoices..."
              prefix={<Search size={16} className="text-gray-400" />}
              className="md:w-64"
              allowClear
            />
            <Select placeholder="Status" className="md:w-40" allowClear>
              <Option value="draft">Draft</Option>
              <Option value="sent">Sent</Option>
              <Option value="paid">Paid</Option>
              <Option value="overdue">Overdue</Option>
            </Select>
            <Select placeholder="Date Range" className="md:w-40" allowClear>
              <Option value="today">Today</Option>
              <Option value="week">This Week</Option>
              <Option value="month">This Month</Option>
              <Option value="year">This Year</Option>
            </Select>
            <Button icon={<Filter size={16} />}>More Filters</Button>
          </div>
        </Card>

        {/* Statistics Cards */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic title="Total Invoices" value={stats.total} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Paid"
                value={stats.paid}
                precision={2}
                prefix="€"
                valueStyle={{ color: token.colorSuccess }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Pending"
                value={stats.pending}
                precision={2}
                prefix="€"
                valueStyle={{ color: token.colorInfo }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Overdue"
                value={stats.overdue}
                precision={2}
                prefix="€"
                valueStyle={{ color: token.colorError }}
              />
            </Card>
          </Col>
        </Row>

        {/* Main Table */}
        <Card bodyStyle={{ padding: 0 }}>
          <Table
            columns={columns}
            dataSource={invoices}
            loading={loading}
            scroll={{ x: 800 }} // Allows horizontal scroll on mobile
            pagination={{
              total: invoices.length,
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} items`,
            }}
          />
        </Card>
      </Space>
    </MainLayout>
  );
};

export default InvoicesPage;
