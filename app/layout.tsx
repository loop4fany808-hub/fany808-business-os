import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FANY808 | Business OS',
  description: 'The operating system for FANY808 music production.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
