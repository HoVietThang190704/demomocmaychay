import type { Metadata } from 'next';
import { MOC_MAY_ASSETS } from '@/data/mocMayContent';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mộc Mây Chay | Nấu ăn như ở nhà – Ẩm thực chay thanh lành',
  description:
    'Mộc Mây Chay mang đến những món ăn chay thanh nhẹ, giàu hương vị từ rau củ tự nhiên, gạo nông sản, nấm Việt và sen Việt. Đặt bàn hoặc đặt món online ngay.',
  icons: {
    icon: MOC_MAY_ASSETS.favicon,
  },
  openGraph: {
    title: 'Mộc Mây Chay – Ẩm thực thực vật thanh lành',
    description:
      'Ăn lành, sống nhẹ, an nhiên mỗi ngày. Đặt bàn và đặt món chay online tại Mộc Mây Chay.',
    images: [MOC_MAY_ASSETS.ogImage],
    locale: 'vi_VN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
