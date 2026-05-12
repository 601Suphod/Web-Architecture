import './globals.css';
import { Inter, IBM_Plex_Sans_Thai } from 'next/font/google';

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const thai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-thai',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Studio Atelier — Architecture Portfolio',
    template: '%s · Studio Atelier',
  },
  description:
    'พอร์ตโฟลิโอสถาปนิก รับออกแบบบ้าน อาคารพาณิชย์ งานภายใน และภูมิทัศน์ ออกแบบและเซ็นรับรองโดยสถาปนิก',
  openGraph: {
    title: 'Studio Atelier — Architecture Portfolio',
    description: 'พอร์ตโฟลิโองานออกแบบสถาปัตยกรรมและงานภายใน',
    type: 'website',
    locale: 'th_TH',
  },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="th" className={`${sans.variable} ${thai.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-white text-ink">{children}</body>
    </html>
  );
}
