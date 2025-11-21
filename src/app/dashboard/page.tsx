"use client";

import {
  Avatar,
  Button,
  Card,
  Col,
  ConfigProvider,
  Progress,
  Row,
  Segmented,
  Statistic,
  Table,
  Tag,
  theme,
  Tooltip,
} from "antd";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MoreHorizontal,
  PieChart,
  Plus,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MainLayout } from "../components";
import { useAuth } from "../hooks/useAuth";
import { useCompanyStore, useUIStore } from "../store";
import { formatCurrency } from "../utils/format";

const { useToken } = theme;

const DashboardPage = () => {
  const { setBreadcrumbs } = useUIStore();
  const { company } = useCompanyStore();
  const router = useRouter();
  const { token } = useToken();

  // Ensure user is authenticated
  useAuth(true);

  useEffect(() => {
    setBreadcrumbs([{ label: "Dashboard" }]);
  }, [setBreadcrumbs]);

  // Mock Data
  const stats = {
    totalBalance: 320845.2,
    income: 12378.2,
    expenses: 5788.21,
    taxReserve: 14376.16,
    taxGoal: 20000.0,
    businessAccount: 8672.2,
  };

  const recentActivities = [
    {
      key: "1",
      type: "Incoming",
      party: "Theo Lawrence",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Theo",
      description: "Consulting Services",
      amount: 9960.0,
      status: "Success",
      date: "Oct 18, 2024",
    },
    {
      key: "2",
      type: "Outgoing",
      party: "Adobe Creative",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Adobe",
      description: "Monthly Subscription",
      amount: 54.2,
      status: "Pending",
      date: "Oct 17, 2024",
    },
    {
      key: "3",
      type: "Outgoing",
      party: "AWS Web Services",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AWS",
      description: "Server Costs",
      amount: 240.5,
      status: "Success",
      date: "Oct 16, 2024",
    },
    {
      key: "4",
      type: "Incoming",
      party: "Global Tech",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Global",
      description: "Project Milestone 1",
      amount: 12500.0,
      status: "Processing",
      date: "Oct 15, 2024",
    },
  ];

  // Table Columns
  const columns = [
    {
      title: "Transaction",
      dataIndex: "party",
      key: "party",
      render: (text: string, record: any) => (
        <div className="flex items-center gap-3">
          <Avatar
            src={record.avatar}
            size={40}
            shape="square"
            className="rounded-xl bg-gray-50"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-800">{text}</span>
            <span className="text-xs text-gray-500">{record.description}</span>
          </div>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      responsive: ["md"],
      render: (text: string) => <span className="text-gray-500">{text}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color = "default";
        if (status === "Success") color = "success";
        if (status === "Pending") color = "warning";
        if (status === "Processing") color = "processing";
        return (
          <Tag bordered={false} color={color} className="rounded-full px-3">
            {status}
          </Tag>
        );
      },
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      align: "right" as const,
      render: (amount: number, record: any) => (
        <div
          className={`font-bold ${
            record.type === "Incoming" ? "text-green-600" : "text-gray-800"
          }`}
        >
          {record.type === "Incoming" ? "+" : "-"}
          {formatCurrency(amount, "EUR")}
        </div>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#6C5DD3",
          borderRadius: 16, // Softer, modern corners
          fontFamily: "inherit",
        },
        components: {
          Card: {
            boxShadowTertiary: "0 4px 20px rgba(0,0,0,0.03)", // Subtle premium shadow
          },
          Segmented: {
            itemSelectedBg: "#6C5DD3",
            itemSelectedColor: "#fff",
            trackBg: "#F4F2FF",
          },
        },
      }}
    >
      <MainLayout>
        <div className="space-y-6 max-w-[1600px] mx-auto">
          {/* Header Area */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Financial Overview
              </h1>
              <p className="text-gray-500">
                Welcome back, {company?.name || "Admin"}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white p-1.5 rounded-xl shadow-sm border border-gray-100">
              <Segmented
                options={["Daily", "Weekly", "Monthly"]}
                defaultValue="Weekly"
                size="middle"
              />
              <div className="w-px h-6 bg-gray-200 mx-1" />
              <Tooltip title="Create new invoice">
                <Button
                  type="primary"
                  shape="circle"
                  icon={<Plus size={18} />}
                  onClick={() => router.push("/invoices/new")}
                  className="shadow-md shadow-indigo-200"
                />
              </Tooltip>
              <Tooltip title="Export Report">
                <Button
                  type="text"
                  shape="circle"
                  icon={<Download size={18} className="text-gray-500" />}
                />
              </Tooltip>
            </div>
          </div>

          <Row gutter={[24, 24]}>
            {/* Left Column - Main Stats */}
            <Col xs={24} lg={16} className="space-y-6">
              {/* Secondary Metrics Grid */}
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <Card bordered={false} className="h-full">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-green-50 rounded-lg text-green-600">
                        <TrendingUp size={20} />
                      </div>
                      <Tag color="success" bordered={false}>
                        +8.2%
                      </Tag>
                    </div>
                    <Statistic
                      title={
                        <span className="text-gray-500 font-medium">
                          Total Income
                        </span>
                      }
                      value={stats.income}
                      precision={2}
                      prefix="€"
                      valueStyle={{ fontWeight: 700, fontSize: "24px" }}
                    />
                    <div className="mt-4">
                      <Progress
                        percent={75}
                        size="small"
                        strokeColor="#22c55e"
                        trailColor="#dcfce7"
                        showInfo={false}
                      />
                      <div className="flex justify-between mt-1 text-xs text-gray-400">
                        <span>Goal: €15k</span>
                        <span>75%</span>
                      </div>
                    </div>
                  </Card>
                </Col>
                <Col xs={24} sm={12}>
                  <Card bordered={false} className="h-full">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-red-50 rounded-lg text-red-500">
                        <TrendingDown size={20} />
                      </div>
                      <Tag color="error" bordered={false}>
                        -2.4%
                      </Tag>
                    </div>
                    <Statistic
                      title={
                        <span className="text-gray-500 font-medium">
                          Total Expenses
                        </span>
                      }
                      value={stats.expenses}
                      precision={2}
                      prefix="€"
                      valueStyle={{ fontWeight: 700, fontSize: "24px" }}
                    />
                    <div className="mt-4">
                      <Progress
                        percent={45}
                        size="small"
                        strokeColor="#ef4444"
                        trailColor="#fee2e2"
                        showInfo={false}
                      />
                      <div className="flex justify-between mt-1 text-xs text-gray-400">
                        <span>Limit: €12k</span>
                        <span>45%</span>
                      </div>
                    </div>
                  </Card>
                </Col>
              </Row>

              {/* Recent Transactions Table */}
              <Card
                bordered={false}
                title={
                  <span className="text-lg font-bold">Recent Transactions</span>
                }
                extra={
                  <Button
                    type="link"
                    className="text-[#6C5DD3] p-0 flex items-center"
                  >
                    View All <ArrowRight size={16} className="ml-1" />
                  </Button>
                }
              >
                <Table
                  columns={columns}
                  dataSource={recentActivities}
                  pagination={false}
                  rowClassName="hover:bg-gray-50 transition-colors cursor-pointer"
                />
              </Card>
            </Col>

            {/* Right Column - Sidebar Stats */}
            <Col xs={24} lg={8} className="space-y-6">
              {/* Tax Reserve Card */}
              <Card bordered={false} className="bg-gray-900 text-white">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Target size={18} />
                    <span>Tax Reserve</span>
                  </div>
                  <Button
                    type="text"
                    icon={
                      <MoreHorizontal size={20} className="text-gray-400" />
                    }
                  />
                </div>

                <div className="mb-6">
                  <div className="text-3xl font-bold mb-1">
                    €{stats.taxReserve.toLocaleString()}
                  </div>
                  <div className="text-gray-400 text-sm">
                    of €{stats.taxGoal.toLocaleString()} goal
                  </div>
                </div>

                <div className="mb-6">
                  <Progress
                    percent={Math.round(
                      (stats.taxReserve / stats.taxGoal) * 100
                    )}
                    showInfo={false}
                    strokeColor={{ "0%": "#A78BFA", "100%": "#6C5DD3" }}
                    trailColor="rgba(255,255,255,0.1)"
                    strokeWidth={12}
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-400">
                    <span>0%</span>
                    <span>
                      {Math.round((stats.taxReserve / stats.taxGoal) * 100)}%
                    </span>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#6C5DD3] rounded-lg">
                      <PieChart size={16} className="text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">Auto-save</div>
                      <div className="text-xs text-gray-400">
                        On every incoming
                      </div>
                    </div>
                  </div>
                  <ConfigProvider
                    theme={{
                      components: { Switch: { colorPrimary: "#6C5DD3" } },
                    }}
                  >
                    <Tag color="purple">Active</Tag>
                  </ConfigProvider>
                </div>
              </Card>

              {/* Quick Transfer / Shortcuts */}
              <Card bordered={false} title="Quick Actions">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    block
                    size="large"
                    className="h-20 flex flex-col items-center justify-center gap-2 border-gray-100 bg-gray-50 hover:bg-[#F4F2FF] hover:border-[#6C5DD3] hover:text-[#6C5DD3]"
                  >
                    <Plus size={20} />
                    <span className="text-xs font-medium">New Invoice</span>
                  </Button>
                  <Button
                    block
                    size="large"
                    className="h-20 flex flex-col items-center justify-center gap-2 border-gray-100 bg-gray-50 hover:bg-[#F4F2FF] hover:border-[#6C5DD3] hover:text-[#6C5DD3]"
                  >
                    <ArrowUpRight size={20} />
                    <span className="text-xs font-medium">Send Transfer</span>
                  </Button>
                  <Button
                    block
                    size="large"
                    className="h-20 flex flex-col items-center justify-center gap-2 border-gray-100 bg-gray-50 hover:bg-[#F4F2FF] hover:border-[#6C5DD3] hover:text-[#6C5DD3]"
                  >
                    <PieChart size={20} />
                    <span className="text-xs font-medium">Add Expense</span>
                  </Button>
                  <Button
                    block
                    size="large"
                    className="h-20 flex flex-col items-center justify-center gap-2 border-gray-100 bg-gray-50 hover:bg-[#F4F2FF] hover:border-[#6C5DD3] hover:text-[#6C5DD3]"
                  >
                    <Download size={20} />
                    <span className="text-xs font-medium">Statements</span>
                  </Button>
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </MainLayout>
    </ConfigProvider>
  );
};

export default DashboardPage;
