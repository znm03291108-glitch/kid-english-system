import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kid English AI 学习系统",
  description: "小学生英语跟读、单词书写、句子训练、错题本和家长报告系统",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
