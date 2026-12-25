import type { Metadata } from 'next';
import { Playfair_Display } from 'next/font/google';
import Script from 'next/script';

import '@/index.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'Hayah-ai Videoke 🎤',
  description: 'Local karaoke app for personal use',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={playfairDisplay.variable}>
      <body>
        {children}
        {/* youtube-player requests this over http on http pages, which the CSP blocks */}
        <Script src="https://www.youtube.com/iframe_api" strategy="afterInteractive" />
      </body>
    </html>
  );
}
