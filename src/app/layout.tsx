import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from '@ant-design/nextjs-registry';

const jost = Jost({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Sequence - Invoice Manager",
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
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}
