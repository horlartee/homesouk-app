import type { Metadata } from "next";
import "./globals.css";
import "../sass/main.scss";
import { ConfigProvider } from "antd";

export const metadata: Metadata = {
  title: "Homesouk",
  description: "Keys to Your Dream Home",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#024959",
        },
      }}
    >
      <html lang="en">
        <body>{children}</body>
      </html>
    </ConfigProvider>
  );
}
