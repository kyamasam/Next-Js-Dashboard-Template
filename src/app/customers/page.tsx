"use client";

import type { MenuProps } from "antd";
import {
  Button,
  Card,
  Col,
  Dropdown,
  Form,
  Input,
  message,
  Modal,
  Row,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import {
  Edit,
  Mail,
  MapPin,
  MoreVertical,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MainLayout } from "../components";
import { useAuth } from "../hooks/useAuth";
import { useUIStore } from "../store";
import { formatCurrency } from "../utils/format";

const { Title, Text } = Typography;

const CustomersPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: "Customers" }]);
  }, [setBreadcrumbs]);

  // Mock data
  const customers = [
    {
      key: "1",
      id: "CUST-001",
      name: "Acme Corporation",
      email: "contact@acme.com",
      phone: "+1 (555) 123-4567",
      address: "123 Business St, New York, NY 10001",
      status: "active",
      totalInvoiced: 45000,
      totalPaid: 40000,
      balance: 5000,
    },
    {
      key: "2",
      id: "CUST-002",
      name: "TechStart Inc.",
      email: "info@techstart.com",
      phone: "+1 (555) 234-5678",
      address: "456 Tech Ave, San Francisco, CA 94102",
      status: "active",
      totalInvoiced: 28500,
      totalPaid: 28500,
      balance: 0,
    },
    {
      key: "3",
      id: "CUST-003",
      name: "Global Solutions",
      email: "hello@global.com",
      phone: "+1 (555) 345-6789",
      address: "789 Global Rd, Boston, MA 02101",
      status: "active",
      totalInvoiced: 62000,
      totalPaid: 50000,
      balance: 12000,
    },
    {
      key: "4",
      id: "CUST-004",
      name: "Design Studio",
      email: "studio@design.com",
      phone: "+1 (555) 456-7890",
      address: "321 Creative Ln, Austin, TX 78701",
      status: "inactive",
      totalInvoiced: 12200,
      totalPaid: 12200,
      balance: 0,
    },
  ];

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      message.success("Customer created successfully!");
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error("Failed to create customer");
    } finally {
      setLoading(false);
    }
  };

  const getActionMenu = (record: any): MenuProps["items"] => [
    {
      key: "edit",
      icon: <Edit size={16} />,
      label: "Edit",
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

  const columns = [
    {
      title: "Customer",
      dataIndex: "name",
      key: "name",
      render: (text: string, record: any) => (
        <>
          <Text strong>{text}</Text>
          <br />
          <Text type="secondary">
            <Space size="small" align="center">
              <Mail size={14} />
              <span>{record.email}</span>
            </Space>
          </Text>
        </>
      ),
    },
    {
      title: "Contact",
      dataIndex: "phone",
      key: "phone",
      render: (text: string, record: any) => (
        <Space direction="vertical" size={0}>
          <Space size="small" align="center">
            <Phone size={14} />
            <Text>{text}</Text>
          </Space>
          <Space size="small" align="start">
            <MapPin size={14} style={{ flexShrink: 0, marginTop: 4 }} />
            <Text type="secondary">{record.address}</Text>
          </Space>
        </Space>
      ),
    },
    {
      title: "Total Invoiced",
      dataIndex: "totalInvoiced",
      key: "totalInvoiced",
      align: "right",
      render: (amount: number) => (
        <Text strong>{formatCurrency(amount, "EUR")}</Text>
      ),
    },
    {
      title: "Total Paid",
      dataIndex: "totalPaid",
      key: "totalPaid",
      align: "right",
      render: (amount: number) => (
        <Text style={{ color: "#3f8600" }} strong>
          {formatCurrency(amount, "EUR")}
        </Text>
      ),
    },
    {
      title: "Balance",
      dataIndex: "balance",
      key: "balance",
      align: "right",
      render: (amount: number) => (
        <Text style={{ color: amount > 0 ? "#cf1322" : undefined }} strong>
          {formatCurrency(amount, "EUR")}
        </Text>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "active" ? "success" : "default"}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      align: "center",
      render: (_: any, record: any) => (
        <Dropdown menu={{ items: getActionMenu(record) }} trigger={["click"]}>
          <Button type="text" icon={<MoreVertical size={16} />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <MainLayout>
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
        {/* Header */}
        <Row align="middle" justify="space-between">
          <Col>
            <Title level={2}>Customers</Title>
            <Text type="secondary">Manage your customer database</Text>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<Plus size={16} />}
              onClick={showModal}
            >
              Add Customer
            </Button>
          </Col>
        </Row>

        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic title="Total Customers" value={customers.length} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Active"
                value={customers.filter((c) => c.status === "active").length}
                valueStyle={{ color: "#3f8600" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Total Revenue"
                value={customers.reduce((sum, c) => sum + c.totalPaid, 0)}
                formatter={(value) => formatCurrency(value as number, "EUR")}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Outstanding"
                value={customers.reduce((sum, c) => sum + c.balance, 0)}
                formatter={(value) => formatCurrency(value as number, "EUR")}
                valueStyle={{ color: "#cf1322" }}
              />
            </Card>
          </Col>
        </Row>

        {/* Table */}
        {/* <Card
          title="All Customers"
          extra={
            <Input
              placeholder="Search customers..."
              prefix={<Search size={16} style={{ color: 'rgba(0,0,0,.25)' }} />}
              style={{ width: 250 }}
              allowClear
            />
          }
        > */}
        <Table
          columns={columns}
          dataSource={customers}
          loading={loading}
          pagination={{
            total: customers.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} items`,
          }}
        />
        {/* </Card> */}
      </Space>

      {/* Add Customer Modal */}
      <Modal
        title="Add New Customer"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            name="name"
            label="Customer Name"
            rules={[{ required: true, message: "Please enter customer name" }]}
          >
            <Input placeholder="Acme Corporation" size="large" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Required" },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input
                  prefix={
                    <Mail size={16} style={{ color: "rgba(0,0,0,.25)" }} />
                  }
                  placeholder="contact@acme.com"
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="Phone"
                rules={[{ required: true, message: "Required" }]}
              >
                <Input
                  prefix={
                    <Phone size={16} style={{ color: "rgba(0,0,0,.25)" }} />
                  }
                  placeholder="+1 (555) 123-4567"
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: "Please enter address" }]}
          >
            <Input.TextArea
              placeholder="123 Business St, New York, NY 10001"
              rows={3}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Add Customer
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </MainLayout>
  );
};

export default CustomersPage;
