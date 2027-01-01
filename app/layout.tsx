import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import ParallaxBackground from '@/components/ParallaxBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pickleball Tournaments - Elite Competition Platform',
  description: 'Join the most exciting pickleball tournaments with stunning visuals and competitive play',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ParallaxBackground />
        <Header />
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        <a href="mailto:support@jot.rocks?subject=%5BPickle%20App%5D%20App%20support" style={{ display: "block", textAlign: "center", fontSize: 14, padding: 12, textDecoration: "underline" }}>App support</a>
      </body>
    </html>
  );
}