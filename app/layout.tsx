import type { Metadata } from 'next';
import { Prompt } from 'next/font/google';
import './globals.css';

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'STVC New Year Treats | ส่งความสุข ต้อนรับปีใหม่',
  description: 'ระบบสั่งซื้อเบเกอรี่สุดพิเศษต้อนรับปีใหม่ STVC New Year Treats',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${prompt.className} antialiased`}>{children}</body>
    </html>
  );
}
