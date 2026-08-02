import type { Metadata } from 'next';
import { Lora, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Toaster } from '@/components/ui/toaster';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-source-sans-3',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://1911consulting.org'),
  title: '1911 Consulting | NC State University',
  description: "NC State's first student-run consulting organization partnering exclusively with faculty.",
  keywords: ['NC State', 'Consulting', 'Student Consulting', 'Faculty', 'NCSU', 'Business Strategy', '1911 Consulting'],
  openGraph: {
    title: '1911 Consulting | NC State University',
    description: "NC State's first student-run consulting organization partnering exclusively with faculty.",
    url: 'https://1911consulting.org',
    siteName: '1911 Consulting',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '1911 Consulting | NC State University',
    description: "NC State's first student-run consulting organization partnering exclusively with faculty.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceSans3.variable} ${lora.variable} font-body antialiased`}>
        <FirebaseClientProvider>
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
