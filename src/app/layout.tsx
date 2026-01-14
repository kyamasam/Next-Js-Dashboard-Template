import { Breadcrumbs, Sidebar, Topbar } from "@/components";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  display: 'swap',
});

// Default metadata - will be overridden by DynamicMetadata component on client side
export const metadata: Metadata = {
  title: "Invoice Manager",
  description: "Modern invoicing and financial management application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" className={jost.className}>
      <body>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#16a2a2',
                borderRadius: 8,
              },
            }}
          >
            <div className="min-h-screen flex bg-gray-50">
              <Sidebar />
              <div className="flex-1">
                <Topbar />
                <main className="p-6">
                  <Breadcrumbs />
                  {children}
                </main>
              </div>
            </div>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
