import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Musabbir — Developer & Disaster-Management Researcher',
  description:
    'Developer and disaster-management researcher turning satellite data and AI agents into tools for flood response.',
  keywords: [
    'Musabbir',
    'geospatial',
    'flood response',
    'earth observation',
    'AI agents',
    'disaster management',
    'remote sensing',
  ],
  openGraph: {
    title: 'Musabbir — Developer & Disaster-Management Researcher',
    description:
      'Turning satellite data and AI agents into tools for flood response and environmental monitoring.',
    type: 'website',
    images: [
      {
        // TODO: replace with your own OG image URL
        url: 'https://bolt.new/static/og_default.png',
        width: 1200,
        height: 630,
        alt: 'Musabbir — portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Musabbir — Developer & Disaster-Management Researcher',
    description:
      'Turning satellite data and AI agents into tools for flood response and environmental monitoring.',
    images: ['https://bolt.new/static/og_default.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}
        style={{ fontFamily: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif' }}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
