import type { Metadata } from 'next';
import { Providers } from '@/components/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kakke Di Hatti - AI-Powered Premium Punjabi Food',
  description: 'Experience India\'s most advanced Punjabi restaurant ordering platform with AI recommendations, 3D thali builder, and luxury rewards.',
  keywords: 'food delivery, punjabi restaurant, AI ordering, food-tech',
  openGraph: {
    title: 'Kakke Di Hatti',
    description: 'Premium Punjabi Food-Tech Ecosystem',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="true" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-dark text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
