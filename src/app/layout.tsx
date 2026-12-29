import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/providers/ThemeProvider';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAF9' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://my-portfolio-oussama05farah-5777.vercel.app'),
  title: {
    default: 'Oussama FARAH — Software Engineer',
    template: '%s | Oussama FARAH',
  },
  description: 'Software engineering student at 1337 (42 Network). Systems programming, game development, full-stack web applications. C, C++, Go, TypeScript, React, Docker.',
  keywords: ['software engineer', 'systems programming', 'game development', 'C', 'C++', 'Go', 'TypeScript', 'React', 'Docker', '42 Network', '1337'],
  authors: [{ name: 'Oussama FARAH' }],
  creator: 'Oussama FARAH',
  publisher: 'Oussama FARAH',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://my-portfolio-oussama05farah-5777.vercel.app',
    siteName: 'Oussama FARAH',
    title: 'Oussama FARAH — Software Engineer',
    description: 'Systems programming, game development, full-stack web applications.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Oussama FARAH — Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oussama FARAH — Software Engineer',
    description: 'Systems programming, game development, full-stack web applications.',
    images: ['/images/og-image.png'],
    creator: '@oussama_fa',
  },
  verification: undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <TooltipProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}