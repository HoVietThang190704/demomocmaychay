import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Lora } from 'next/font/google';
import { MOC_MAY_ASSETS } from '@/data/mocMayContent';
import './globals.css';

const lora = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lora',
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-be-vietnam',
});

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
    <html lang="vi" className={`${lora.variable} ${beVietnam.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
