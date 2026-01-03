import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppProviders } from '@/components/providers';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Inter, Space_Grotesk } from 'next/font/google';

const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const fontSpaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Early Owl Cafe | Australian-Inspired Brunch in Salt Lake City',
  description: 'Fresh, Instagram-worthy brunch in SLC. Order online for delivery or pickup. Gluten-free options available. Open daily 8AM-3PM.',
  keywords: 'brunch, breakfast, Salt Lake City, Australian cafe, gluten-free, delivery',
  openGraph: {
    title: 'Early Owl Cafe - SLC Brunch',
    description: 'Australian-inspired brunch & breakfast in the heart of Salt Lake City.',
    images: [
      {
        url: 'https://picsum.photos/seed/brunch-spread/1200/630',
        width: 1200,
        height: 630,
        alt: 'A beautiful spread of brunch dishes',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#0a1128',
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("font-body antialiased", fontInter.variable, fontSpaceGrotesk.variable)}>
        <AppProviders>
          {children}
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
