"use client";

import { useAuthStore, useDashboardConfigStore, useUIStore } from "@/store";
import { Button, ConfigProvider, Drawer, Layout, Menu, theme } from "antd";
import {
  BarChart3,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Package,
  PieChart,
  Receipt,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const { Sider } = Layout;

// 0. Define the Palette
const COLORS = {
  primary: "#6C5DD3", // Nucleus Purple
  // NEW: Subtle Cool Blue Background
  sidebarBg: "#F4F7FE",
  // Active item becomes a White "Card"
  activeItemBg: "#FFFFFF",
  // Hover state is a slightly deeper blue tint
  hoverItemBg: "#E6EEFA",
};

interface MenuItemData {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: MenuItemData[];
}

const menuData: MenuItemData[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={18} />,
    path: "/dashboard",
  },
  {
    key: "invoices",
    label: "Invoices",
    icon: <FileText size={18} />,
    path: "/invoices",
  },
  {
    key: "customers",
    label: "Customers",
    icon: <Users size={18} />,
    path: "/customers",
  },
  {
    key: "products",
    label: "Products",
    icon: <Package size={18} />,
    path: "/products",
  },
  {
    key: "reports",
    label: "Reports",
    icon: <BarChart3 size={18} />,
    children: [
      {
        key: "sales-reports",
        label: "Sales Analysis",
        icon: <TrendingUp size={16} />,
        path: "/reports/sales",
      },
      {
        key: "expense-reports",
        label: "Expenses",
        icon: <PieChart size={16} />,
        path: "/reports/expenses",
      },
    ],
  },
  {
    key: "tax-management",
    label: "Tax Management",
    icon: <Receipt size={18} />,
    path: "/tax-management",
  },
  {
    key: "settings",
    label: "Settings",
    icon: <Settings size={18} />,
    path: "/settings",
  },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { dashboardName, dashboardLogo } = useDashboardConfigStore();
  const { token } = theme.useToken();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mapMenuItems = (items: MenuItemData[]): any[] => {
    return items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          icon: item.icon,
          label: item.label,
          children: mapMenuItems(item.children),
        };
      }
      return {
        key: item.path || item.key,
        icon: item.icon,
        label: <Link href={item.path!}>{item.label}</Link>,
      };
    });
  };

  const menuItems = mapMenuItems(menuData);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const SidebarContent = (
    <div className={`flex flex-col h-full transition-all duration-300 `}>

      {/* Logo Section */}
      <div className="flex items-center justify-between px-6 h-20 transition-all">
        {(!sidebarCollapsed || isMobile) && (
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            {dashboardLogo ? (
              <Image
                src={dashboardLogo}
                alt={`${dashboardName} logo`}
                width={36}
                height={36}
                className="w-9 h-9 object-contain flex-shrink-0"
              />
            ) : (
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{ backgroundColor: COLORS.primary }}
              >
                <span className="text-white font-bold text-lg">
                  {dashboardName.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <span className="font-bold text-xl text-gray-800 tracking-tight">
              {dashboardName}
            </span>
          </div>
        )}

        {!isMobile && (
          <Button
            type="text"
            icon={<MenuIcon size={20} className="text-gray-500" />}
            onClick={toggleSidebar}
            className={sidebarCollapsed ? "mx-auto" : ""}
          />
        )}
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto py-2">
        {(!sidebarCollapsed || isMobile) && (
          <div className="px-6 mb-3 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            General
          </div>
        )}
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          style={{ borderRight: 0, background: "transparent" }}
          className="px-3"
        />
      </div>

      {/* Logout Section */}
      <div className="p-4 mx-2 mb-2">
        <Button
          type="text"
          danger
          block={!sidebarCollapsed || isMobile}
          icon={<LogOut size={18} />}
          onClick={handleLogout}
          className="flex items-center justify-center sm:justify-start h-11 hover:bg-red-50 rounded-xl"
        >
          {(!sidebarCollapsed || isMobile) && (
            <span className="ml-3 font-medium">Logout</span>
          )}
        </Button>
      </div>
    </div>
  );

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: COLORS.primary,
        },
        components: {
          Menu: {
            // Active State: White card
            itemSelectedBg: COLORS.activeItemBg,
            itemSelectedColor: COLORS.primary,

            // Hover State: Subtle Blue Tint
            itemHoverBg: COLORS.hoverItemBg,

            // Shape & Spacing
            itemBorderRadius: 12,
            itemMarginInline: 12,
            itemHeight: 48,

            // Typography
            fontSize: 14,
            iconSize: 18,

            // Submenu styling
            subMenuItemBg: "transparent",
          },
          Drawer: {
            colorBgElevated: COLORS.sidebarBg,
          },
        },
      }}
    >
      {/* Mobile: Drawer */}
      {isMobile ? (
        <Drawer
          placement="left"
          closable={false}
          onClose={toggleSidebar}
          open={!sidebarCollapsed}
          width={256}
          styles={{ body: { padding: 0 } }}
        >
          {SidebarContent}
        </Drawer>
      ) : (
        /* Desktop: Sider */
        <Sider
          trigger={null}
          collapsible
          collapsed={sidebarCollapsed}
          width={260}
          collapsedWidth={88}
          className="h-screen  left-0 top-0 z-50"
          style={{
            backgroundColor: COLORS.sidebarBg, // <-- THE SUBTLE BLUE BG
            borderRight: "1px solid rgba(0,0,0,0.03)", // Very subtle border
            left: 0,
            top: 0,
            zIndex: 50,
          }}
        >
          {SidebarContent}
        </Sider>
      )}
    </ConfigProvider>
  );
};
